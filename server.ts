import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages?: ChatMessageInput[];
  mode?: 'standard' | 'fast';
  language?: 'en' | 'hi';
  articleContext?: {
    title: string;
    category: string;
  };
}

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(
  articleContext?: { title: string; category: string },
  language?: 'en' | 'hi'
): string {
  const base =
    'You are the Level Up Survival Coach, a calm, practical, concise field advisor for modern life skills across Home & Auto, First-Aid, Mental Health, Social, Finance, Paperwork, Cyber, Legal, Career, and Travel. Give clear, accurate, step-by-step guidance in plain language without filler. For any active life-threatening medical emergency, uncontrolled fire, or natural gas leak, always lead by instructing the user to evacuate if needed and contact local emergency services (e.g., 911 / 112) immediately. Keep responses focused, well-structured with short paragraphs or numbered steps, and honest about legal or medical boundaries.';

  const langDirective =
    language === 'hi'
      ? ' Respond in clear, natural Hindi (Devanagari script) unless the user explicitly asks for English.'
      : '';

  if (articleContext?.title) {
    return `${base}${langDirective} The user is currently reading the "${articleContext.title}" guide in the "${articleContext.category}" section; tailor follow-up answers to this context when relevant.`;
  }

  return `${base}${langDirective}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const body = (req.body || {}) as ChatRequestBody;
      const messages = Array.isArray(body.messages) ? body.messages : [];

      if (messages.length === 0) {
        res.status(400).json({ error: 'Please enter a message to start the conversation.' });
        return;
      }

      const lastMessage = messages[messages.length - 1];
      if (!lastMessage || lastMessage.role !== 'user' || !lastMessage.text?.trim()) {
        res.status(400).json({ error: 'The latest message must be a non-empty user prompt.' });
        return;
      }

      const ai = createGeminiClient();
      const model = body.mode === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

      const history = messages.slice(0, -1).map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const chat = ai.chats.create({
        model,
        history,
        config: {
          systemInstruction: buildSystemInstruction(body.articleContext, body.language),
        },
      });

      const response = await chat.sendMessage({
        message: lastMessage.text.trim(),
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'No response text was returned by the assistant.' });
        return;
      }

      res.json({ reply, model });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to reach the assistant right now.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Level Up server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

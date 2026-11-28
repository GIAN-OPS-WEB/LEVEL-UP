import { Article } from '../../types/guide';

export const CYBER_ARTICLES: Article[] = [
  {
    id: 'cyber-1',
    categoryId: 'cyber',
    title: 'Hardening Your Digital Identity with Passkeys, Managers, and Hardware 2FA',
    readTime: '5 min read',
    tags: ['cybersecurity', 'passwords', 'passkeys', 'two-factor', 'privacy'],
    content: `Most account takeovers happen because someone reused the same password across a minor site that leaked years ago and your primary email or banking portal. Eliminating password reuse and upgrading SMS verification codes to cryptographic authentication closes ninety-nine percent of mass attacks.

## Deploying a Password Manager and Locking Your Primary Email

Adopt a reputable password manager (such as Bitwarden, 1Password, or a backed-up OS keychain) and generate unique random 16-to-24-character passwords for every account. Protect the vault itself with one memorable five-to-six-word master passphrase written down once on paper inside your home safe. Hardening your primary email inbox comes first, since inbox control lets attackers reset passwords everywhere else.

## Replacing SMS Codes With Passkeys and Hardware Security Keys

Switch away from text-message codes—which remain vulnerable to mobile carrier SIM swaps—to authenticator apps, passkeys, or physical hardware security keys like YubiKeys. Register two hardware keys for critical email and financial logins (keeping one backup key at home) and print emergency recovery backup codes for your physical binder. Also enable Port-Out / Number Lock protection with your wireless carrier PIN.`,
  },
  {
    id: 'cyber-2',
    categoryId: 'cyber',
    title: 'Immediate Containment Protocol When an Account or Device Is Compromised',
    readTime: '5 min read',
    tags: ['breach', 'phishing', 'malware', 'incident response', 'recovery'],
    content: `The first thirty minutes after discovering a suspicious login alert, unauthorized charge, or accidental click on a convincing phishing link determine whether an incident stays minor or spirals into identity theft. Follow a disciplined containment sequence rather than panicking.

## Isolating the Compromised Device and Auditing Email Persistence

If you suspect malware or remote-access scam software on a laptop, disconnect it from Wi-Fi and Ethernet immediately and conduct all account recovery from a separate clean device. For hijacked cloud accounts, revoke all active sessions immediately—and inside email settings, inspect **Forwarding rules**, **Filters**, **Connected OAuth apps**, and **Recovery numbers** right away to purge stealth rules attackers leave behind to intercept password resets.

## Changing Passwords and Containing Financial Exposure

Generate fresh unique passwords starting with email, banking, and password vaults, and re-enroll app or hardware 2FA. Call card fraud departments strictly using numbers printed on the back of physical cards, freeze credit bureaus across Equifax, Experian, and TransUnion, and preserve screenshots of phishing messages and login logs before deleting anything.`,
  },
  {
    id: 'cyber-3',
    categoryId: 'cyber',
    title: 'Spotting Modern Phishing, Deepfake Voice Scams, and Fake Support Calls',
    readTime: '5 min read',
    tags: ['phishing', 'scams', 'social engineering', 'voice cloning', 'security'],
    content: `Scammers have largely moved past typo-ridden lottery emails. Modern social engineering uses urgent caller-ID spoofing ("Your bank fraud desk calling"), cloned family voices synthesized from short social videos, and pixel-perfect login clones designed to make you react before thinking.

## Defeating Urgent Phone and Text Impersonators

Never trust caller ID displays or incoming text sender names, both of which can be spoofed trivially to read "Chase Fraud" or "IRS." Whenever someone calls claiming your account is locked, an unauthorized wire is pending, or a relative needs immediate bail money via gift cards or cryptocurrency, hang up cleanly without arguing. Never press "1" to speak to an agent from a suspicious call or tap links inside urgent delivery or toll-road texts. Instead, open a clean browser or dial the official number printed on the back of your bank card—or call your relative directly on their normal number—to verify calmly.

For close family members, agree on a simple verbal "family safeword" never shared online or in texts; if a panicked voice ever begs for urgent cash claiming a dead phone or accident, asking for that safeword stops AI voice-cloning scams cold.

## Inspecting Login URLs and Email Headers Before Entering Credentials

Always check the exact domain immediately preceding the first single slash in your browser address bar—` + "`login.yourbank.com.verify-alert.info`" + ` belongs to ` + "`verify-alert.info`" + `, not your bank. Using a password manager provides built-in phishing protection because the manager refuses to autofill saved credentials onto lookalike look-domain pages.`,
  },
  {
    id: 'cyber-4',
    categoryId: 'cyber',
    title: 'Setting Up Automated Offline-Resilient Backups (The 3-2-1 Rule)',
    readTime: '5 min read',
    tags: ['backups', 'ransomware', 'data loss', 'hard drive', 'cloud'],
    content: `Hard drives fail silently without warning, laptops get stolen out of backpacks, and ransomware encrypts synced folders instantly across connected drives. Cloud-sync services like Dropbox or OneDrive are helpful collaboration tools, yet syncing is NOT a true backup—if ransomware or accidental deletion wipes a file on your laptop, the sync client faithfully deletes it from the cloud seconds later.

## Applying the 3-2-1 Backup Architecture Simply

Protect irreplaceable family photos, financial spreadsheets, and creative projects with the proven **3-2-1 rule**: keep **three** copies of important data, stored on **two** different media types, with at least **one** copy kept physically off-site and isolated from daily writes.

Copy one lives on your primary computer. Copy two runs automatically onto a dedicated local external SSD (via Time Machine on Mac or File History on Windows) kept disconnected in a drawer between weekly or monthly backups—unplugging the drive physically protects it completely against ransomware and power surges. Copy three backs up automatically via encrypted, versioned cloud backup software (keeping thirty-to-ninety-day file history snapshots so deleted or encrypted files can be rolled back cleanly).

## Testing a Restore Once a Year

An untested backup is merely an assumption. Every six or twelve months, pick one random old folder from your external drive and cloud snapshot and test restoring a file onto your desktop to verify your recovery password works and files open cleanly without corruption.`,
  },
  {
    id: 'cyber-5',
    categoryId: 'cyber',
    title: 'Securing Your Home Wi-Fi Router, Smart Devices, and Public Network Habits',
    readTime: '5 min read',
    tags: ['wifi', 'router', 'iot', 'vpn', 'network security'],
    content: `Your home router sits at the front door of every phone, laptop, smart TV, and baby monitor inside your house, yet most people leave default factory settings untouched for five years straight. Five focused minutes of router hygiene dramatically shrinks your household attack surface.

## Locking Down Router Administration and Guest Segmentation

Log into your router's local admin portal and perform four baseline adjustments: change the default administrator login password to a unique string stored in your password manager, confirm Wi-Fi encryption is set strictly to **WPA2-AES** or **WPA3** (never legacy WEP or TKIP), disable **UPnP** and **WPS** (PIN-based setup features frequently exploited), and turn on automatic router firmware updates.

Enable your router's **Guest Wi-Fi network** for visiting friends and—even more usefully—move inexpensive smart plugs, cameras, and smart TVs onto that isolated guest network so a poorly patched smart appliance cannot scan laptops or storage drives on your main network.

## Working Safely on Public Airport and Hotel Wi-Fi

Most modern websites already encrypt traffic end-to-end via HTTPS (verify the padlock and avoid clicking past certificate warning screens). On untrusted airport, cafe, or hotel networks, turn off automatic file sharing/AirDrop for everyone, verify you are connecting to the exact venue SSID confirmed by staff rather than an evil-twin hotspot named "Free Airport WiFi," and use a trustworthy VPN or your phone's cellular hotspot whenever accessing sensitive work dashboards or banking portals.`,
  },
  {
    id: 'cyber-6',
    categoryId: 'cyber',
    title: 'Reducing Your Digital Footprint and Opting Out of Data Brokers',
    readTime: '5 min read',
    tags: ['privacy', 'data brokers', 'doxxing', 'footprint', 'spam'],
    content: `Type your full name and city into a search engine and dozens of people-search sites often publish your current street address, relatives' names, phone numbers, and age freely. That aggregated exposure fuels tailored phishing, SIM-swap targeting, and endless spam calls. While total invisibility online is unrealistic, scrubbing the largest exposure points takes one afternoon and cuts unwanted targeting sharply.

## Using Email Aliases and Secondary Phone Numbers for Signups

Stop handing your primary email inbox and real mobile number to every retail loyalty kiosk, newsletter, and one-off delivery app. Use email masking aliases (built into iCloud Hide My Email, Firefox Relay, Fastmail, or DuckDuckGo Email Protection) so each store receives a unique forwarding address—if a merchant leaks or sells your address, you identify the exact culprit immediately and disable that single alias in one click. Similarly, keep a free secondary VoIP number for classified listings, parking apps, and merchant forms so your real SIM-bound mobile line stays private.

## Scrubbing Personal Details From Major People-Search Directories

Visit the top consumer people-search aggregators (such as Whitepages, Spokeo, BeenVerified, and Radaris) directly via their bottom-footer "Opt Out" or "Do Not Sell My Info" links—or run a scheduled annual cleanup—to suppress public listings of your home address and phone number. Tighten privacy settings on social media profiles so friend lists, birth years, and hometowns are hidden from public search engines, and delete dormant accounts from unused forums before they become the next breach headline.`,
  },
];

export type StickmanDiagramId =
  | 'shutoff-valves'
  | 'cpr-compressions'
  | 'heimlich-thrusts'
  | 'choking-infant'
  | 'heat-hypothermia'
  | 'fracture-splint'
  | 'physiological-sigh'
  | 'circadian-light'
  | 'focus-blocks'
  | 'deescalation-stance'
  | 'cash-buckets'
  | 'three-two-one-backup'
  | 'traffic-stop'
  | 'star-interview'
  | 'hotel-exit-count'
  | 'carry-on-capsule';

interface StickmanDiagramProps {
  diagramId: StickmanDiagramId;
  caption?: string;
  compact?: boolean;
}

const DIAGRAMS: Record<
  StickmanDiagramId,
  {
    title: string;
    render: () => React.ReactNode;
  }
> = {
  'shutoff-valves': {
    title: 'Quarter-turn valve perpendicular to pipe = OFF',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Left side: ON vs OFF ball valve */}
        <line x1="58" y1="36" x2="58" y2="155" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
        <rect x="48" y="82" width="20" height="24" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <line x1="58" y1="94" x2="58" y2="54" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="5" strokeLinecap="round" />
        <text x="58" y="178" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">PARALLEL = ON</text>

        {/* Arrow between */}
        <path d="M96 94 H134 M126 87 L134 94 L126 101" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="115" y="79" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">90°</text>

        {/* Right valve: OFF */}
        <line x1="176" y1="36" x2="176" y2="155" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
        <rect x="166" y="82" width="20" height="24" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <line x1="176" y1="94" x2="216" y2="94" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="5" strokeLinecap="round" />
        <text x="176" y="178" textAnchor="middle" fill="#B91C1C" className="dark:fill-red-400" fontSize="11" fontWeight="700">ACROSS = OFF</text>

        {/* Divider */}
        <line x1="242" y1="28" x2="242" y2="195" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />

        {/* Stickman standing to side of breaker box */}
        <rect x="318" y="54" width="44" height="62" rx="4" stroke="currentColor" strokeWidth="2.5" />
        <line x1="330" y1="70" x2="350" y2="70" stroke="currentColor" strokeWidth="2" />
        <line x1="330" y1="84" x2="350" y2="84" stroke="currentColor" strokeWidth="2" />
        <line x1="330" y1="98" x2="350" y2="98" stroke="currentColor" strokeWidth="2" />
        {/* Stickman body angled safely aside */}
        <circle cx="282" cy="64" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="282" y1="76" x2="282" y2="128" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="282" y1="92" x2="318" y2="78" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="282" y1="92" x2="266" y2="116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="282" y1="128" x2="268" y2="165" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="282" y1="128" x2="296" y2="165" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="318" y="185" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">STAND TO SIDE, 1 HAND</text>
      </svg>
    ),
  },
  'cpr-compressions': {
    title: 'Hands-only CPR: locked elbows, center chest, 100-120 BPM',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ground line */}
        <line x1="36" y1="184" x2="364" y2="184" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        {/* Supine person */}
        <circle cx="105" cy="166" r="13" stroke="currentColor" strokeWidth="2.5" />
        <line x1="118" y1="170" x2="245" y2="170" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="245" y1="170" x2="310" y2="178" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="245" y1="170" x2="310" y2="164" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rescuer kneeling */}
        <circle cx="190" cy="60" r="13" stroke="currentColor" strokeWidth="2.5" />
        <line x1="190" y1="73" x2="206" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Knees */}
        <polyline points="206,132 230,180 264,180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Locked straight arms directly above sternum */}
        <line x1="194" y1="88" x2="172" y2="167" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" strokeLinecap="round" />
        {/* Push depth arrow */}
        <path d="M150 112 V154 M144 146 L150 154 L156 146" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="115" y="128" textAnchor="middle" fill="#B91C1C" className="dark:fill-red-400" fontSize="10" fontWeight="700">2+ IN DEEP</text>
        {/* Target chest mark */}
        <circle cx="172" cy="170" r="7" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2" strokeDasharray="2 2" />
        <text x="275" y="64" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="11" fontWeight="700">ARMS LOCKED 90°</text>
        <text x="275" y="82" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">100–120 BPM · FULL RECOIL</text>
      </svg>
    ),
  },
  'heimlich-thrusts': {
    title: '5 back blows alternating with 5 inward-upward abdominal thrusts',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Left panel: 5 Back Blows */}
        <circle cx="76" cy="64" r="11" stroke="currentColor" strokeWidth="2.5" />
        <path d="M76 75 L96 122" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="122" x2="88" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="122" x2="112" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rescuer behind delivering blow */}
        <circle cx="144" cy="60" r="11" stroke="currentColor" strokeWidth="2.5" />
        <line x1="144" y1="71" x2="144" y2="128" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="144" y1="128" x2="134" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="144" y1="128" x2="156" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="144" y1="86" x2="94" y2="94" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" strokeLinecap="round" />
        <path d="M112 72 L96 86" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" />
        <text x="108" y="198" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">1. FIVE BACK BLOWS</text>

        <line x1="200" y1="28" x2="200" y2="202" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />

        {/* Right panel: 5 J-thrusts */}
        <circle cx="272" cy="56" r="11" stroke="currentColor" strokeWidth="2.5" />
        <line x1="272" y1="67" x2="272" y2="126" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="272" y1="126" x2="262" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="272" y1="126" x2="282" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rescuer wrapping arms */}
        <circle cx="312" cy="58" r="11" stroke="currentColor" strokeWidth="2.5" />
        <line x1="312" y1="69" x2="312" y2="128" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="312" y1="128" x2="304" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="312" y1="128" x2="324" y2="174" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M312 88 L272 104" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" strokeLinecap="round" />
        {/* J motion arrow */}
        <path d="M250 112 Q264 112 264 94 M259 99 L264 92 L269 99" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="296" y="198" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">2. IN &amp; UP J-THRUSTS</text>
      </svg>
    ),
  },
  'choking-infant': {
    title: 'Infant choking: head lower than chest on forearm',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stickman kneeling/sitting supporting infant face down */}
        <circle cx="136" cy="54" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="136" y1="66" x2="136" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="136,132 108,154 108,186" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="136" y1="88" x2="86" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Infant face down */}
        <circle cx="80" cy="128" r="8" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <line x1="88" y1="124" x2="122" y2="108" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" strokeLinecap="round" />
        <path d="M105 84 L105 106 M100 100 L105 107 L110 100" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" />
        <text x="112" y="206" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">5 FACE-DOWN BACK SLAPS</text>

        <line x1="204" y1="28" x2="204" y2="206" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />

        {/* Right: Face up chest thrusts */}
        <circle cx="322" cy="54" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="322" y1="66" x2="322" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="322,132 292,154 292,186" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="322" y1="88" x2="262" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="256" cy="126" r="8" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <line x1="264" y1="122" x2="298" y2="108" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" strokeLinecap="round" />
        <path d="M276 82 L281 106" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" />
        <text x="292" y="206" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">5 TWO-FINGER THRUSTS</text>
      </svg>
    ),
  },
  'heat-hypothermia': {
    title: 'Target neck, armpits, and groin for rapid temperature control',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stickman figure showing core cooling/warming zones */}
        <circle cx="132" cy="48" r="14" stroke="currentColor" strokeWidth="2.5" />
        <line x1="132" y1="62" x2="132" y2="132" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="132" y1="80" x2="96" y2="112" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="132" y1="80" x2="168" y2="112" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="132" y1="132" x2="112" y2="188" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="132" y1="132" x2="152" y2="188" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Highlight target vascular nodes */}
        <circle cx="132" cy="66" r="6" fill="#1E40AF" className="dark:fill-blue-400" />
        <circle cx="116" cy="84" r="6" fill="#1E40AF" className="dark:fill-blue-400" />
        <circle cx="148" cy="84" r="6" fill="#1E40AF" className="dark:fill-blue-400" />
        <circle cx="132" cy="128" r="6" fill="#1E40AF" className="dark:fill-blue-400" />

        {/* Callout lines */}
        <line x1="142" y1="66" x2="215" y2="58" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="1.75" />
        <text x="222" y="62" fill="currentColor" fontSize="11" fontWeight="700">NECK ARTERIES</text>

        <line x1="156" y1="84" x2="215" y2="96" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="1.75" />
        <text x="222" y="100" fill="currentColor" fontSize="11" fontWeight="700">ARMPITS</text>

        <line x1="140" y1="128" x2="215" y2="134" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="1.75" />
        <text x="222" y="138" fill="currentColor" fontSize="11" fontWeight="700">GROIN &amp; CORE</text>

        <text x="222" y="168" fill="currentColor" fontSize="10" opacity="0.75">Heat stroke: cool fast</text>
        <text x="222" y="184" fill="currentColor" fontSize="10" opacity="0.75">Hypothermia: warm core gently</text>
      </svg>
    ),
  },
  'fracture-splint': {
    title: 'Splint above and below fracture without forcing bone alignment',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Splint board */}
        <rect x="64" y="128" width="272" height="14" rx="4" stroke="currentColor" strokeWidth="2.5" />
        {/* Arm resting */}
        <line x1="76" y1="108" x2="195" y2="108" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <line x1="195" y1="108" x2="316" y2="98" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        {/* Fracture zone */}
        <circle cx="195" cy="108" r="14" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2" strokeDasharray="3 3" />
        <text x="195" y="78" textAnchor="middle" fill="#B91C1C" className="dark:fill-red-400" fontSize="10" fontWeight="700">DO NOT TIE HERE</text>
        {/* Ties above and below */}
        <rect x="114" y="96" width="14" height="52" rx="3" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <rect x="266" y="90" width="14" height="58" rx="3" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="121" y="172" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">TIE ABOVE</text>
        <text x="273" y="172" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">TIE BELOW</text>
        <text x="200" y="198" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">PAD HOLLOWS · CHECK FINGER WARMTH</text>
      </svg>
    ),
  },
  'physiological-sigh': {
    title: 'Double nasal inhale + long slow mouth exhale',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stickman seated calmly */}
        <circle cx="90" cy="64" r="13" stroke="currentColor" strokeWidth="2.5" />
        <line x1="90" y1="77" x2="90" y2="138" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="90,138 124,138 124,180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="90" y1="96" x2="118" y2="118" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Breath waveform */}
        <path
          d="M168 148 L216 74 L228 84 L248 54 L348 152"
          stroke="#1E40AF"
          className="dark:stroke-blue-400"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="192" y="102" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">1. INHALE 80%</text>
        <text x="248" y="42" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">2. TOP-OFF SIP</text>
        <text x="308" y="106" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">3. LONG EXHALE (2×)</text>
        <text x="256" y="185" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">Repeat 2–3 cycles to trigger vagal downshift</text>
      </svg>
    ),
  },
  'circadian-light': {
    title: 'Outdoor daylight within 30 minutes sets melatonin 14-16 hours later',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sun */}
        <circle cx="82" cy="56" r="18" stroke="#B45309" className="dark:stroke-amber-400" strokeWidth="2.5" />
        <line x1="82" y1="26" x2="82" y2="32" stroke="#B45309" className="dark:stroke-amber-400" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="112" y1="56" x2="118" y2="56" stroke="#B45309" className="dark:stroke-amber-400" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="104" y1="78" x2="132" y2="100" stroke="#B45309" className="dark:stroke-amber-400" strokeWidth="2" strokeDasharray="3 3" />

        {/* Stickman outside walking */}
        <circle cx="154" cy="108" r="11" stroke="currentColor" strokeWidth="2.5" />
        <line x1="154" y1="119" x2="154" y2="160" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="154" y1="160" x2="140" y2="194" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="154" y1="160" x2="168" y2="194" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="154" y1="132" x2="174" y2="146" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Timer bridge */}
        <path d="M196 124 H278 M270 118 L278 124 L270 130" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="237" y="110" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">+14–16 HRS</text>

        {/* Moon + cool room */}
        <path d="M326 68 A16 16 0 1 0 342 84 A12 12 0 1 1 326 68 Z" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="330" y="124" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">MELATONIN</text>
        <text x="330" y="142" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">60–67°F ROOM</text>
        <text x="115" y="212" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">10–15 MIN OUTDOOR LIGHT</text>
      </svg>
    ),
  },
  'focus-blocks': {
    title: 'Phone in another room + 25-minute single-task blocks',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Desk + Stickman focused */}
        <line x1="56" y1="146" x2="210" y2="146" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="110" cy="84" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="110" y1="96" x2="110" y2="146" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="110" y1="112" x2="146" y2="136" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="148" y="128" width="38" height="16" rx="2" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="133" y="176" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">25–45 MIN SINGLE TASK</text>

        {/* Wall */}
        <line x1="240" y1="42" x2="240" y2="188" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4" opacity="0.35" />

        {/* Phone in other room */}
        <rect x="304" y="92" width="28" height="48" rx="4" stroke="currentColor" strokeWidth="2.5" />
        <line x1="296" y1="84" x2="340" y2="148" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" strokeLinecap="round" />
        <text x="318" y="176" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">PHONE OUT OF SIGHT</text>
      </svg>
    ),
  },
  'deescalation-stance': {
    title: 'Two arm-lengths distance, angled stance, relaxed visible palms',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Agitated person left */}
        <circle cx="88" cy="64" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="88" y1="76" x2="88" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="88" y1="92" x2="120" y2="78" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="88" y1="132" x2="74" y2="180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="88" y1="132" x2="102" y2="180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Distance arrow */}
        <path d="M134 112 H256 M142 106 L134 112 L142 118 M248 106 L256 112 L248 118" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="195" y="98" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">2 ARM-LENGTHS</text>

        {/* Calm stickman right */}
        <circle cx="304" cy="64" r="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="304" y1="76" x2="304" y2="132" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="304" y1="92" x2="274" y2="112" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="304" y1="92" x2="328" y2="116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="304" y1="132" x2="290" y2="180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="304" y1="132" x2="318" y2="180" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="304" y="204" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">OPEN PALMS · LOW VOICE</text>
      </svg>
    ),
  },
  'cash-buckets': {
    title: 'Split paycheck automatically into 4 isolated accounts on payday',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="148" y="24" width="104" height="32" rx="6" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="200" y="44" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="11" fontWeight="700">PAYCHECK</text>

        <path d="M200 56 V84 M60 84 H340 M60 84 V108 M153 84 V108 M247 84 V108 M340 84 V108" stroke="currentColor" strokeWidth="2" opacity="0.45" />

        <rect x="22" y="110" width="76" height="62" rx="6" stroke="currentColor" strokeWidth="2.2" />
        <text x="60" y="136" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">BILLS</text>
        <text x="60" y="154" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">~50%</text>

        <rect x="115" y="110" width="76" height="62" rx="6" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="153" y="136" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">SAVINGS</text>
        <text x="153" y="154" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">20%+</text>

        <rect x="209" y="110" width="76" height="62" rx="6" stroke="currentColor" strokeWidth="2.2" />
        <text x="247" y="136" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">SINKING</text>
        <text x="247" y="154" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">10%</text>

        <rect x="302" y="110" width="76" height="62" rx="6" stroke="currentColor" strokeWidth="2.2" />
        <text x="340" y="136" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">SPEND</text>
        <text x="340" y="154" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">Guilt-free</text>

        <text x="200" y="202" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">AUTOMATE TRANSFERS ON PAYDAY MORNING</text>
      </svg>
    ),
  },
  'three-two-one-backup': {
    title: '3 copies on 2 media types, 1 kept off-site or unplugged',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="32" y="64" width="90" height="58" rx="6" stroke="currentColor" strokeWidth="2.5" />
        <text x="77" y="96" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">1. LAPTOP</text>
        <text x="77" y="144" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">Daily work</text>

        <path d="M128 93 H152" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeDasharray="3 3" />

        <rect x="155" y="64" width="90" height="58" rx="6" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="200" y="96" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="11" fontWeight="700">2. COLD SSD</text>
        <text x="200" y="144" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="600">Unplug after sync</text>

        <path d="M251 93 H275" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeDasharray="3 3" />

        <rect x="278" y="64" width="90" height="58" rx="6" stroke="currentColor" strokeWidth="2.5" />
        <text x="323" y="96" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">3. CLOUD</text>
        <text x="323" y="144" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">Versioned off-site</text>

        <text x="200" y="194" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">3 COPIES · 2 MEDIA · 1 OFF-SITE</text>
      </svg>
    ),
  },
  'traffic-stop': {
    title: 'Engine off, dome light on, hands visibly atop steering wheel',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Steering wheel */}
        <circle cx="152" cy="118" r="44" stroke="currentColor" strokeWidth="4" opacity="0.5" />
        <circle cx="152" cy="118" r="10" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
        {/* Hands at 10 and 2 */}
        <circle cx="122" cy="84" r="8" fill="#1E40AF" className="dark:fill-blue-400" />
        <circle cx="182" cy="84" r="8" fill="#1E40AF" className="dark:fill-blue-400" />
        <text x="152" y="54" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">BOTH HANDS VISIBLE AT 10 &amp; 2</text>

        {/* Checklist on right */}
        <text x="236" y="84" fill="currentColor" fontSize="11" fontWeight="700">1. Engine Off + Window Down</text>
        <text x="236" y="110" fill="currentColor" fontSize="11" fontWeight="700">2. Dome Light On at Night</text>
        <text x="236" y="136" fill="currentColor" fontSize="11" fontWeight="700">3. Announce Before Reaching</text>
        <text x="236" y="162" fill="#1E40AF" className="dark:fill-blue-400" fontSize="11" fontWeight="700">4. "I Do Not Consent to Searches"</text>
      </svg>
    ),
  },
  'star-interview': {
    title: 'Deliver behavioral answers under 2 minutes with Situation-Task-Action-Result',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="28" y="68" width="76" height="68" rx="6" stroke="currentColor" strokeWidth="2" />
        <text x="66" y="96" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">S + T</text>
        <text x="66" y="116" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">20% (~20s)</text>

        <path d="M110 102 H128" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />

        <rect x="132" y="54" width="136" height="96" rx="8" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="3" />
        <text x="200" y="96" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="15" fontWeight="700">ACTION</text>
        <text x="200" y="118" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">60% · "I decided..."</text>

        <path d="M272 102 H290" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />

        <rect x="294" y="68" width="78" height="68" rx="6" stroke="currentColor" strokeWidth="2" />
        <text x="333" y="96" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">RESULT</text>
        <text x="333" y="116" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">20% · Metric</text>

        <text x="200" y="188" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">TARGET 90–120 SECONDS TOTAL, THEN PAUSE</text>
      </svg>
    ),
  },
  'hotel-exit-count': {
    title: 'Count exact doors between your room and the nearest stairwell exit',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hallway */}
        <line x1="36" y1="158" x2="364" y2="158" stroke="currentColor" strokeWidth="2.5" opacity="0.35" />
        {/* Doors */}
        <rect x="52" y="96" width="32" height="62" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" />
        <text x="68" y="84" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="10" fontWeight="700">YOUR ROOM</text>

        <rect x="118" y="96" width="32" height="62" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <text x="134" y="84" textAnchor="middle" fill="currentColor" fontSize="10">1</text>

        <rect x="184" y="96" width="32" height="62" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <text x="200" y="84" textAnchor="middle" fill="currentColor" fontSize="10">2</text>

        <rect x="250" y="96" width="32" height="62" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <text x="266" y="84" textAnchor="middle" fill="currentColor" fontSize="10">3</text>

        {/* Exit stairs */}
        <rect x="316" y="96" width="36" height="62" stroke="#B91C1C" className="dark:stroke-red-400" strokeWidth="2.5" />
        <text x="334" y="84" textAnchor="middle" fill="#B91C1C" className="dark:fill-red-400" fontSize="10" fontWeight="700">STAIRS</text>

        {/* Stickman walking path */}
        <path d="M88 180 H308 M300 174 L308 180 L300 186" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="200" y="206" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">COUNT DOORS IN CASE OF SMOKE · NEVER ELEVATOR</text>
      </svg>
    ),
  },
  'carry-on-capsule': {
    title: 'Pack 48-hour essentials + documents in under-seat personal sling',
    render: () => (
      <svg viewBox="0 0 400 225" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Main bag */}
        <rect x="44" y="54" width="136" height="106" rx="10" stroke="currentColor" strokeWidth="2.5" />
        <text x="112" y="92" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">OVERHEAD PACK</text>
        <text x="112" y="114" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">5-day neutral layers</text>
        <text x="112" y="132" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.75">Rain shell + spare shoes</text>

        {/* Under-seat sling */}
        <rect x="218" y="66" width="138" height="94" rx="10" stroke="#1E40AF" className="dark:stroke-blue-400" strokeWidth="2.8" />
        <text x="287" y="94" textAnchor="middle" fill="#1E40AF" className="dark:fill-blue-400" fontSize="11" fontWeight="700">UNDER-SEAT SLING</text>
        <text x="287" y="116" textAnchor="middle" fill="currentColor" fontSize="10">Passport · Meds · Cards</text>
        <text x="287" y="134" textAnchor="middle" fill="currentColor" fontSize="10">Charger + 48-hr shirt</text>

        <text x="200" y="194" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">NEVER SEPARATE FROM MEDS OR DOCUMENTS AT GATE CHECK</text>
      </svg>
    ),
  },
};

export function StickmanDiagram({ diagramId, caption, compact = false }: StickmanDiagramProps) {
  const diagram = DIAGRAMS[diagramId];
  if (!diagram) return null;

  return (
    <div
      role="img"
      aria-label={caption || diagram.title}
      className={`w-full overflow-hidden rounded-xl border border-[#DFD8C8] dark:border-stone-800 bg-[#F4F0E6] dark:bg-stone-900/90 text-stone-800 dark:text-stone-200 ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/9]'
      }`}
    >
      {diagram.render()}
    </div>
  );
}

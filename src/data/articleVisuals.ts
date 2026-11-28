import { StickmanDiagramId } from '../components/StickmanDiagram';

export interface ArticleVisual {
  cardVisual:
    | { kind: 'photo'; src: string; alt: string }
    | { kind: 'stickman'; diagramId: StickmanDiagramId; alt: string };
  detailCaption: string;
  secondaryStepVisual?:
    | { kind: 'photo'; src: string; alt: string; caption: string }
    | { kind: 'stickman'; diagramId: StickmanDiagramId; caption: string };
}

const PHOTOS = {
  refHome: '/src/assets/images/ref_home_auto_1794647134774.jpg',
  refFirstAid: '/src/assets/images/ref_first_aid_1794647135536.jpg',
  refMental: '/src/assets/images/ref_mental_health_1794647135582.jpg',
  refSocial: '/src/assets/images/ref_social_1794647135730.jpg',
  refFinance: '/src/assets/images/ref_finance_1794647136419.jpg',
  refPaperwork: '/src/assets/images/ref_paperwork_1794647136426.jpg',
  refCyber: '/src/assets/images/ref_cyber_1794647136812.jpg',
  refLegal: '/src/assets/images/ref_legal_1794647137012.jpg',
  refCareer: '/src/assets/images/ref_career_1794647137850.jpg',
  refTravel: '/src/assets/images/ref_travel_1794647137571.jpg',
  tutJumper: '/src/assets/images/tut_jumper_cables_1794647723378.jpg',
  tutJack: '/src/assets/images/tut_tire_jack_1794647723546.jpg',
  tutPTrap: '/src/assets/images/tut_p_trap_sink_1794647724974.jpg',
  tutGrease: '/src/assets/images/tut_grease_lid_1794647738321.jpg',
  tutBreaker: '/src/assets/images/tut_breaker_panel_1794647726322.jpg',
  tutBurnWater: '/src/assets/images/tut_burn_water_1794647726706.jpg',
  tutEpiPen: '/src/assets/images/tut_epipen_thigh_1794647726131.jpg',
  tutTourniquet: '/src/assets/images/tut_tourniquet_kit_1794647726494.jpg',
  tutLeaseVideo: '/src/assets/images/tut_lease_walkthrough_1794647727101.jpg',
  tutOfflineMap: '/src/assets/images/tut_offline_travel_1794647727920.jpg',
};

export const ARTICLE_VISUALS: Record<string, ArticleVisual> = {
  // Home & Auto (6 distinct visuals)
  'home-auto-1': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'shutoff-valves',
      alt: 'Stickman diagram showing quarter-turn water valve turned perpendicular to pipe and standing sideways at breaker panel',
    },
    detailCaption: 'Tutorial diagram — Turn ball valves 90° perpendicular to pipe to shut off, and stand sideways when flipping main breakers.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.refHome,
      alt: 'Residential copper plumbing with brass shutoff ball valve, adjustable wrench, and flashlight mounted on wall',
      caption: 'Reference setup — Keep an adjustable wrench and flashlight hung directly beside your main water shutoff valve.',
    },
  },
  'home-auto-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutJumper,
      alt: 'Hands clamping black negative jumper cable onto unpainted metal engine ground point away from dead battery',
    },
    detailCaption: 'Step tutorial — Attach the final black negative clamp to a solid unpainted engine ground bolt, never the dead negative post.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.tutJack,
      alt: 'Steel scissor jack positioned squarely underneath reinforced car pinch-weld jack point beside spare tire',
      caption: 'Step tutorial — Align the scissor jack head strictly under the reinforced steel pinch-weld notch before lifting.',
    },
  },
  'home-auto-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutPTrap,
      alt: 'Hands unscrewing white plastic P-trap slip nut under sink with catch bucket and dry towel underneath',
    },
    detailCaption: 'Step tutorial — Place a bucket and towel directly beneath the U-shaped P-trap before loosening hand-tightened slip nuts.',
  },
  'home-auto-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutGrease,
      alt: 'Oven-mitted hands sliding a flat stainless steel pot lid horizontally across a frying pan to smother grease safely',
    },
    detailCaption: 'Step tutorial — Slide a flat metal lid horizontally across a grease pan from the front edge and turn off the burner.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.tutBreaker,
      alt: 'Hand positioned to the side resetting a residential electrical circuit breaker inside labeled panel',
      caption: 'Step tutorial — Push a tripped breaker fully to Off first until it clicks, then firmly back to On.',
    },
  },
  'home-auto-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutJack,
      alt: 'Roadside tire and spare wheel inspection with lug wrench on pavement',
    },
    detailCaption: 'Roadside reference — Keep a gauge, inflator, and lug wrench accessible before warning lights escalate.',
  },
  'home-auto-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutLeaseVideo,
      alt: 'Person holding smartphone horizontally recording clear condition footage',
    },
    detailCaption: 'Documentation tutorial — Film wide-angle positions and close-up damage immediately while staying out of live lanes.',
  },

  // First-Aid (6 distinct visuals)
  'first-aid-1': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutTourniquet,
      alt: 'Gloved hands wrapping sterile rolled gauze compression bandage firmly over a training forearm',
    },
    detailCaption: 'Step tutorial — Apply continuous direct pressure with sterile gauze; add fresh layers on top rather than lifting early clots.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.tutBurnWater,
      alt: 'Person holding forearm gently beneath cool running tap water over stainless kitchen sink',
      caption: 'Burn tutorial — Hold thermal burns under cool (not icy) running tap water for 15 to 20 minutes to pull heat from deeper tissue.',
    },
  },
  'first-aid-2': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'cpr-compressions',
      alt: 'Stickman kneeling performing hands-only CPR chest compressions with arms locked 90 degrees over center chest',
    },
    detailCaption: 'Action diagram — Lock elbows straight over the lower half of the breastbone and push 2+ inches deep at 100–120 BPM.',
  },
  'first-aid-3': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'heimlich-thrusts',
      alt: 'Stickman delivering 5 back blows followed by 5 inward-and-upward J-shaped abdominal thrusts',
    },
    detailCaption: 'Action diagram — Alternate 5 firm shoulder-blade back blows with 5 inward-and-upward abdominal J-thrusts.',
    secondaryStepVisual: {
      kind: 'stickman',
      diagramId: 'choking-infant',
      caption: 'Infant protocol — Support head lower than chest along your forearm for 5 back slaps, then turn face-up for 5 two-finger thrusts.',
    },
  },
  'first-aid-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutEpiPen,
      alt: 'Holding epinephrine auto-injector trainer vertically at 90 degrees against outer middle thigh over jeans',
    },
    detailCaption: 'Step tutorial — Press the injector firmly at a 90-degree angle into the outer middle thigh (cleanly through denim) and hold.',
  },
  'first-aid-5': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'heat-hypothermia',
      alt: 'Stickman highlighting neck, armpits, and groin vascular zones for rapid cooling or gentle rewarming',
    },
    detailCaption: 'Action diagram — Target high-blood-flow neck, armpit, and groin zones for rapid heat-stroke cooling or gentle core warming.',
  },
  'first-aid-6': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'fracture-splint',
      alt: 'Stickman diagram showing padded splint secured above and below fracture without tying over the break',
    },
    detailCaption: 'Action diagram — Immobilize the limb strictly as found, tying padded splints above and below rather than directly across the break.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.tutBurnWater,
      alt: 'Clean cool running kitchen tap water used for continuous gentle flushing',
      caption: 'Chemical splash tutorial — Flush affected eyes under clean gentle running water for 15–20 minutes continuously from inner corner outward.',
    },
  },

  // Mental Health (6 distinct visuals)
  'mental-health-1': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'physiological-sigh',
      alt: 'Stickman breathing waveform showing double nasal inhale followed by extended exhale',
    },
    detailCaption: 'Action diagram — Take one deep nasal inhale, add a sharp second top-off sip of air, then exhale slowly for twice as long.',
  },
  'mental-health-2': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'circadian-light',
      alt: 'Stickman stepping into morning sunlight within 30 minutes of waking to set melatonin timer',
    },
    detailCaption: 'Action diagram — Step into natural outdoor daylight within 30 minutes of waking to anchor melatonin release 14–16 hours later.',
  },
  'mental-health-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refMental,
      alt: 'Sunlit wooden desk by open window with linen notebook and pencil for scheduled worry capture',
    },
    detailCaption: 'Reference habit — Capture looping worries briefly on paper to review during a scheduled 15-minute daily window.',
  },
  'mental-health-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refSocial,
      alt: 'Two adults having a calm, supportive face-to-face conversation over warm drinks',
    },
    detailCaption: 'Connection reference — Offer concrete low-effort presence and listen calmly without rushing into fixes.',
  },
  'mental-health-5': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'focus-blocks',
      alt: 'Stickman studying at desk for 25 to 45 minutes with smartphone placed in another room',
    },
    detailCaption: 'Action diagram — Place your phone physically in another room to restore sustained 25–45 minute single-task blocks.',
  },
  'mental-health-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refMental,
      alt: 'Calm morning window workspace with warm tea and quiet journal',
    },
    detailCaption: 'Recovery anchor — Keep daily physical scaffolding simple during raw life transitions.',
  },

  // Social (6 distinct visuals)
  'social-1': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'deescalation-stance',
      alt: 'Two stickmen at two arm-lengths distance showing relaxed open palms and calm posture',
    },
    detailCaption: 'Posture diagram — Keep relaxed open posture, calm vocal pacing, and plain factual statements without over-explaining.',
  },
  'social-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refSocial,
      alt: 'Two people smiling and talking warmly across a sunlit wooden table',
    },
    detailCaption: 'Conversation reference — Anchor openings in shared context and ask questions inviting brief stories.',
  },
  'social-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCareer,
      alt: 'Notebook and pen on bright wooden conference table for thoughtful reflection',
    },
    detailCaption: 'Repair reference — Own specific behavior cleanly without conditional disclaimers or excuses.',
  },
  'social-4': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'star-interview',
      alt: 'Structured communication blocks showing context, specific behavior, and outcome',
    },
    detailCaption: 'Structure diagram — Ground feedback in specific recent actions and shared goals rather than personality labels.',
  },
  'social-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutOfflineMap,
      alt: 'Hands holding phone at wooden cafe table ready to confirm specific meetup times',
    },
    detailCaption: 'Habit tutorial — Suggest two specific time windows immediately rather than open-ended "catch up soon" messages.',
  },
  'social-6': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'deescalation-stance',
      alt: 'Stickman maintaining two arm-lengths spacing with open palms and lowered voice',
    },
    detailCaption: 'Action diagram — Create two arm-lengths of space, relax your hands visibly, and lower vocal volume.',
  },

  // Finance (6 distinct visuals)
  'finance-1': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'cash-buckets',
      alt: 'Diagram splitting paycheck automatically into Bills, Savings, Sinking Fund, and Personal Spending buckets',
    },
    detailCaption: 'System diagram — Isolate your emergency buffer from daily checking while sequencing high-APR debt payoff.',
  },
  'finance-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refFinance,
      alt: 'Paper ledger book, brass pen, calculator, and bundled account envelopes on light oak desk',
    },
    detailCaption: 'Ledger reference — Track statement closing dates to keep reported utilization under 10 percent and freeze all three bureaus.',
  },
  'finance-3': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'cash-buckets',
      alt: 'Automated 4-account paycheck routing flow diagram',
    },
    detailCaption: 'Routing diagram — Route fixed bills, wealth goals, sinking funds, and spending automatically on payday morning.',
  },
  'finance-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refFinance,
      alt: 'Minimalist oak desk with ledger and calculator for long-term index planning',
    },
    detailCaption: 'Planning reference — Capture 100% of employer match first, then automate low-fee broad index contributions.',
  },
  'finance-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refPaperwork,
      alt: 'Labeled archival folders and vital tax documents neatly arranged on tabletop',
    },
    detailCaption: 'Tax reference — Transfer 25–30% of freelance payments straight into a dedicated tax savings account the day they clear.',
  },
  'finance-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refLegal,
      alt: 'Printed contract terms beside fountain pen for line-by-line review before signing',
    },
    detailCaption: 'Contract tutorial — Negotiate out-the-door total price rather than stretched monthly payment offers.',
  },

  // Paperwork (6 distinct visuals)
  'paperwork-1': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refPaperwork,
      alt: 'Fireproof vital records pouch and labeled folders containing birth certificate and ID documents',
    },
    detailCaption: 'Vault tutorial — Keep vital originals inside a portable fire-resistant pouch mirrored to an encrypted digital archive.',
  },
  'paperwork-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refFinance,
      alt: 'Desk ledger and calculator ready to audit itemized billing codes against insurance EOB',
    },
    detailCaption: 'Audit tutorial — Cross-check itemized CPT/ICD medical codes line by line against your insurer Explanation of Benefits.',
  },
  'paperwork-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refHome,
      alt: 'Organized home utility setup illustrating home and property coverage readiness',
    },
    detailCaption: 'Coverage reference — Verify replacement-cost property wording and adequate liability limits annually.',
  },
  'paperwork-4': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'three-two-one-backup',
      alt: 'Three-tier vault redundancy diagram for paper, local drive, and cloud legacy access',
    },
    detailCaption: 'Access diagram — Ensure beneficiary forms and encrypted legacy contacts stay synced across accounts.',
  },
  'paperwork-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refTravel,
      alt: 'Passport and official identity documents laid out cleanly beside travel pouch',
    },
    detailCaption: 'ID recovery reference — Use surviving primary IDs cleanly through official .gov portals without paying middlemen.',
  },
  'paperwork-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutLeaseVideo,
      alt: 'Using smartphone camera to document model numbers, receipts, and home records cleanly',
    },
    detailCaption: 'Archive tutorial — Photograph appliance serial stickers alongside purchase receipts before installing against walls.',
  },

  // Cyber (6 distinct visuals)
  'cyber-1': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCyber,
      alt: 'Laptop on wooden desk with metallic USB hardware security key plugged in beside security checklist',
    },
    detailCaption: 'Hardware tutorial — Register two hardware security keys on primary email, password vault, and financial logins.',
  },
  'cyber-2': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'focus-blocks',
      alt: 'Isolating compromised device from network and recovering from clean second machine',
    },
    detailCaption: 'Containment flow — Disconnect the suspect machine immediately and run all recovery steps from a known-clean device.',
  },
  'cyber-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutOfflineMap,
      alt: 'Inspecting smartphone screen carefully before trusting urgent alerts or links',
    },
    detailCaption: 'Verification tutorial — Hang up on urgent caller-ID impersonators and dial the official number printed on your physical card.',
  },
  'cyber-4': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'three-two-one-backup',
      alt: '3-2-1 backup diagram showing laptop, unplugged cold SSD, and versioned off-site cloud backup',
    },
    detailCaption: 'Backup diagram — Keep 3 copies across 2 media types with 1 copy physically unplugged or off-site against ransomware.',
  },
  'cyber-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCyber,
      alt: 'Laptop security configuration workspace with hardware key and checklist',
    },
    detailCaption: 'Network reference — Segment smart home devices onto an isolated guest Wi-Fi network with WPA2/WPA3 enabled.',
  },
  'cyber-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refPaperwork,
      alt: 'Organizing and pruning exposed personal records',
    },
    detailCaption: 'Privacy reference — Route store signups through unique email aliases so leaked addresses disable in one click.',
  },

  // Legal (6 distinct visuals)
  'legal-1': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'traffic-stop',
      alt: 'Driver posture diagram showing hands visible at 10 and 2 atop steering wheel with checklist',
    },
    detailCaption: 'Posture diagram — Keep hands visible at the top of the wheel, announce before reaching, and state non-consent calmly.',
  },
  'legal-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutLeaseVideo,
      alt: 'Tenant holding smartphone horizontally filming empty apartment baseboard and window latch on move-in day',
    },
    detailCaption: 'Step tutorial — Film a continuous daylight walkthrough of empty rooms, baseboards, and appliances before unpacking.',
    secondaryStepVisual: {
      kind: 'photo',
      src: PHOTOS.refLegal,
      alt: 'Printed residential lease agreement beside brass apartment keys and pen',
      caption: 'Contract tutorial — Confirm every verbal promise appears in writing and calendar your 60-to-90-day renewal notice deadline.',
    },
  },
  'legal-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refLegal,
      alt: 'Printed contract documents and pen prepared for organized small-claims binder',
    },
    detailCaption: 'Court reference — Assemble three identical chronological binders with contracts, payment proof, and dated photos.',
  },
  'legal-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refFinance,
      alt: 'Account statements and pen ready for written billing dispute and debt validation letters',
    },
    detailCaption: 'Dispute reference — Submit credit card chargebacks within 60 days and demand written debt validation before paying collectors.',
  },
  'legal-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCareer,
      alt: 'Printed contract agreement pages on sunlit conference table',
    },
    detailCaption: 'Contract reference — Attach a Prior Inventions Schedule and specify Net-15/Net-30 milestones before starting client work.',
  },
  'legal-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refMental,
      alt: 'Private personal notebook kept off work devices for dated contemporaneous logs',
    },
    detailCaption: 'Documentation habit — Store dated factual incident notes privately off company laptops and corporate email.',
  },

  // Career (6 distinct visuals)
  'career-1': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCareer,
      alt: 'Printed single-page resume, leather notebook, and pen on conference table',
    },
    detailCaption: 'Negotiation reference — Request the full written offer breakdown and benchmark base, sign-on, and equity calmly.',
  },
  'career-2': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'star-interview',
      alt: 'STAR interview pacing diagram showing 20% Situation/Task, 60% Action, 20% Result',
    },
    detailCaption: 'Pacing diagram — Spend 60% of your answer on specific personal actions ("I decided...") and pause under two minutes.',
  },
  'career-3': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refSocial,
      alt: 'Two colleagues holding an introductory listening coffee chat during first 30 days',
    },
    detailCaption: 'Onboarding reference — Spend your first 30 days listening to peer bottlenecks before proposing structural changes.',
  },
  'career-4': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'focus-blocks',
      alt: 'Structured concise written update workflow at desk',
    },
    detailCaption: 'Communication habit — Lead every status email with the Bottom Line Up Front in the first two sentences.',
  },
  'career-5': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refMental,
      alt: 'Quiet weekly journal for recording Friday brag-document accomplishments',
    },
    detailCaption: 'Weekly ritual — Log two measurable wins every Friday afternoon so review and interview prep stay effortless.',
  },
  'career-6': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refCareer,
      alt: 'Resume and portfolio notebook prepared cleanly for industry transition',
    },
    detailCaption: 'Transition reference — Translate transferable wins into the target industry vocabulary with one concrete proof sample.',
  },

  // Travel (6 distinct visuals)
  'travel-1': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.refTravel,
      alt: 'Passport, folded paper map, universal power adapter, and travel pouch on linen table',
    },
    detailCaption: 'Contingency reference — Carry encrypted passport scans offline and a printed copy separated from your original booklet.',
  },
  'travel-2': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutOfflineMap,
      alt: 'Smartphone displaying cached offline city street map beside boarding pass and battery bank',
    },
    detailCaption: 'Offline tutorial — Cache city map tiles, local-script hotel addresses, and language packs before boarding your flight.',
  },
  'travel-3': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'circadian-light',
      alt: 'Morning sunlight alignment diagram for rapid destination time-zone reset',
    },
    detailCaption: 'Jet-lag diagram — Walk outside in natural daylight upon morning arrival and cap day-one naps strictly to 20 minutes.',
  },
  'travel-4': {
    cardVisual: {
      kind: 'photo',
      src: PHOTOS.tutLeaseVideo,
      alt: 'Holding smartphone horizontally filming continuous pre-trip inspection video',
    },
    detailCaption: 'Rental tutorial — Record a single uncut walk-around video of bumpers, windshield, wheels, and fuel gauge before exiting the lot.',
  },
  'travel-5': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'carry-on-capsule',
      alt: 'Carry-on capsule diagram separating overhead 5-day wardrobe from under-seat 48-hour essentials sling',
    },
    detailCaption: 'Packing diagram — Keep passport, prescriptions, cards, charger, and one spare outfit inside your under-seat personal sling.',
  },
  'travel-6': {
    cardVisual: {
      kind: 'stickman',
      diagramId: 'hotel-exit-count',
      alt: 'Stickman diagram counting exact doors from hotel room to nearest stairwell exit',
    },
    detailCaption: 'Safety diagram — Count exact doors between your room and the nearest stairwell exit upon arrival; never use elevators in smoke.',
  },
};

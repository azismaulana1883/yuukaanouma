// Complete Uma Musume: Pretty Derby Skill Catalog
// Categories:
// - green (Passive): Arena / Weather / Distance affinities
// - blue (Recovery): Restores stamina
// - yellow (Normal Speed/Accel): Standard velocity/acceleration boost
// - gold (Rare): High-tier velocity/acceleration/recovery
// - red (Debuff): Slows down & drains stamina of rival horses
// - unique (Special Character Skill): Iconic rainbow burst skill

export const UMA_SKILLS = [
  // --- YELLOW (NORMAL SPEED / ACCEL) ---
  {
    id: 'focus',
    name: 'Focus',
    jpName: '集中力',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Start',
    phase: 'start',
    duration: 1.9,
    speedMult: 1.09,
    accelMult: 1.3,
    staminaCost: 0.04,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Mengurangi keterlambatan reaksi di gerbang start.'
  },
  {
    id: 'early_lead',
    name: 'Early Lead',
    jpName: '先駆け',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Acceleration',
    phase: 'early',
    duration: 2.3,
    speedMult: 1.11,
    accelMult: 1.32,
    staminaCost: 0.06,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Akselerasi awal untuk berebut posisi depan.'
  },
  {
    id: 'corner_adept',
    name: 'Corner Adept ○',
    jpName: 'コーナー巧者○',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Velocity',
    phase: 'corner',
    duration: 2.4,
    speedMult: 1.13,
    accelMult: 1.14,
    staminaCost: 0.06,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Menambah kecepatan saat melibas tikungan.'
  },
  {
    id: 'corner_acceleration',
    name: 'Corner Acceleration ○',
    jpName: 'コーナー加速○',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Acceleration',
    phase: 'corner',
    duration: 2.3,
    speedMult: 1.12,
    accelMult: 1.32,
    staminaCost: 0.06,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Akselerasi tajam saat keluar dari tikungan.'
  },
  {
    id: 'ramp_up',
    name: 'Ramp Up',
    jpName: 'ペースアップ',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Velocity',
    phase: 'mid',
    duration: 2.5,
    speedMult: 1.13,
    accelMult: 1.15,
    staminaCost: 0.06,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Meningkatkan tempo lari di pertengahan balapan.'
  },
  {
    id: 'slipstream',
    name: 'Slipstream',
    jpName: 'スリップストリーム',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Overtake',
    phase: 'mid',
    duration: 2.5,
    speedMult: 1.15,
    accelMult: 1.22,
    staminaCost: 0.05,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Memanfaatkan angin di belakang lawan untuk menyalip.'
  },
  {
    id: 'homestretch_haste',
    name: 'Homestretch Haste',
    jpName: '末脚',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Velocity',
    phase: 'final',
    duration: 2.8,
    speedMult: 1.17,
    accelMult: 1.2,
    staminaCost: 0.07,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Dorongan kecepatan ekstra di trek lurus terakhir.'
  },
  {
    id: 'nimble_navigator',
    name: 'Nimble Navigator',
    jpName: '垂れウマ回避',
    colorType: 'yellow',
    tier: 'normal',
    category: 'Overtake',
    phase: 'final',
    duration: 2.5,
    speedMult: 1.14,
    accelMult: 1.24,
    staminaCost: 0.05,
    staminaRestore: 0,
    auraColor: '#ffd43b',
    badgeBg: '#e6a800',
    description: 'Lincah menghindari lawan yang kelelahan di trek akhir.'
  },

  // --- BLUE (RECOVERY / STAMINA) ---
  {
    id: 'corner_recovery',
    name: 'Corner Recovery ○',
    jpName: 'コーナー回復○',
    colorType: 'blue',
    tier: 'blue',
    category: 'Recovery',
    phase: 'corner',
    duration: 2.2,
    speedMult: 1.04,
    accelMult: 1.06,
    staminaCost: 0,
    staminaRestore: 0.22,
    auraColor: '#339af0',
    badgeBg: '#1971c2',
    description: 'Memulihkan stamina saat berbelok di tikungan.'
  },
  {
    id: 'hydrate',
    name: 'Hydrate',
    jpName: '栄養補給',
    colorType: 'blue',
    tier: 'blue',
    category: 'Recovery',
    phase: 'mid',
    duration: 2.2,
    speedMult: 1.04,
    accelMult: 1.06,
    staminaCost: 0,
    staminaRestore: 0.22,
    auraColor: '#339af0',
    badgeBg: '#1971c2',
    description: 'Mengembalikan cadangan stamina di pertengahan lomba.'
  },
  {
    id: 'swinging_maestro',
    name: 'Swinging Maestro',
    jpName: '円弧のマエストロ',
    colorType: 'blue',
    tier: 'gold',
    category: 'Recovery',
    phase: 'corner',
    duration: 2.5,
    speedMult: 1.07,
    accelMult: 1.1,
    staminaCost: 0,
    staminaRestore: 0.36,
    auraColor: '#4dabf7',
    badgeBg: '#1864ab',
    description: 'Pemulihan stamina besar di tikungan agar terhindar dari kelelahan.'
  },
  {
    id: 'gourmand',
    name: 'Gourmand',
    jpName: '食いしん坊',
    colorType: 'blue',
    tier: 'gold',
    category: 'Recovery',
    phase: 'mid',
    duration: 2.4,
    speedMult: 1.07,
    accelMult: 1.08,
    staminaCost: 0,
    staminaRestore: 0.34,
    auraColor: '#4dabf7',
    badgeBg: '#1864ab',
    description: 'Cadangan energi melimpah di pertengahan balapan!'
  },
  {
    id: 'breath_of_fresh_air',
    name: 'Breath of Fresh Air',
    jpName: '好転一息',
    colorType: 'blue',
    tier: 'gold',
    category: 'Recovery',
    phase: 'mid',
    duration: 2.4,
    speedMult: 1.06,
    accelMult: 1.08,
    staminaCost: 0,
    staminaRestore: 0.34,
    auraColor: '#4dabf7',
    badgeBg: '#1864ab',
    description: 'Menarik napas dalam di trek lurus untuk memulihkan stamina.'
  },

  // --- GOLD (RARE SPEED / ACCEL) ---
  {
    id: 'concentration',
    name: 'Concentration',
    jpName: 'コンセントレーション',
    colorType: 'gold',
    tier: 'gold',
    category: 'Start',
    phase: 'start',
    duration: 2.2,
    speedMult: 1.15,
    accelMult: 1.48,
    staminaCost: 0.06,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Start sempurna dari gerbang tanpa jeda!'
  },
  {
    id: 'taking_the_lead',
    name: 'Taking the Lead',
    jpName: '先手必勝',
    colorType: 'gold',
    tier: 'gold',
    category: 'Acceleration',
    phase: 'early',
    duration: 2.6,
    speedMult: 1.16,
    accelMult: 1.42,
    staminaCost: 0.08,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Akselerasi eksplosif di awal lomba.'
  },
  {
    id: 'professor_of_curvature',
    name: 'Professor of Curvature',
    jpName: '弧線のプロフェッサー',
    colorType: 'gold',
    tier: 'gold',
    category: 'Velocity',
    phase: 'corner',
    duration: 2.9,
    speedMult: 1.22,
    accelMult: 1.22,
    staminaCost: 0.09,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Lonjakan kecepatan tinggi saat melibas tikungan!'
  },
  {
    id: 'its_on',
    name: "It's On!",
    jpName: 'アガッてきた！',
    colorType: 'gold',
    tier: 'gold',
    category: 'Velocity',
    phase: 'mid',
    duration: 2.8,
    speedMult: 1.2,
    accelMult: 1.24,
    staminaCost: 0.09,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Kecepatan meningkat drastis di tengah lomba.'
  },
  {
    id: 'in_body_and_mind',
    name: 'In Body and Mind',
    jpName: '全身全霊',
    colorType: 'gold',
    tier: 'gold',
    category: 'Last Spurt',
    phase: 'final',
    duration: 3.0,
    speedMult: 1.24,
    accelMult: 1.36,
    staminaCost: 0.1,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Last Spurt maksimal! Menguras stamina untuk kecepatan puncak.'
  },
  {
    id: 'no_stopping_me',
    name: 'No Stopping Me!',
    jpName: 'ノンストップガール',
    colorType: 'gold',
    tier: 'gold',
    category: 'Last Spurt',
    phase: 'final',
    duration: 2.9,
    speedMult: 1.22,
    accelMult: 1.36,
    staminaCost: 0.09,
    staminaRestore: 0,
    auraColor: '#fcc419',
    badgeBg: '#c89b3c',
    description: 'Menembus celah rombongan tanpa terhentikan!'
  },

  // --- RED (DEBUFF TO RIVALS!) ---
  {
    id: 'tether',
    name: 'Tether',
    jpName: '束縛',
    colorType: 'red',
    tier: 'red',
    category: 'Debuff',
    phase: 'mid',
    duration: 2.4,
    speedMult: 1.03,
    accelMult: 1.05,
    staminaCost: 0.04,
    staminaRestore: 0,
    debuffTarget: 'ahead',
    debuffSpeedMult: 0.87,
    debuffStaminaDrain: 0.12,
    debuffDuration: 2.4,
    auraColor: '#ff4d4f',
    badgeBg: '#c92a2a',
    description: 'Menahan laju 3 lawan terdekat di depan!'
  },
  {
    id: 'trick_rear',
    name: 'Trick (Rear)',
    jpName: 'トリック（後）',
    colorType: 'red',
    tier: 'red',
    category: 'Debuff',
    phase: 'corner',
    duration: 2.3,
    speedMult: 1.02,
    accelMult: 1.04,
    staminaCost: 0.04,
    staminaRestore: 0,
    debuffTarget: 'nearby',
    debuffSpeedMult: 0.89,
    debuffStaminaDrain: 0.14,
    debuffDuration: 2.3,
    auraColor: '#ff4d4f',
    badgeBg: '#c92a2a',
    description: 'Menguras stamina lawan di sekitar pada tikungan!'
  },
  {
    id: 'hesitant_pace',
    name: 'Hesitant Pace Chasers',
    jpName: '先行ためらい',
    colorType: 'red',
    tier: 'red',
    category: 'Debuff',
    phase: 'final',
    duration: 2.5,
    speedMult: 1.02,
    accelMult: 1.04,
    staminaCost: 0.05,
    staminaRestore: 0,
    debuffTarget: 'nearby',
    debuffSpeedMult: 0.86,
    debuffStaminaDrain: 0.14,
    debuffDuration: 2.5,
    auraColor: '#ff4d4f',
    badgeBg: '#c92a2a',
    description: 'Membuat lawan di sekitar ragu & melambat di fase akhir.'
  },
  {
    id: 'all_seeing_eyes',
    name: 'All-Seeing Eyes',
    jpName: '八方にらみ',
    colorType: 'red',
    tier: 'red',
    category: 'Gold Debuff',
    phase: 'mid',
    duration: 2.8,
    speedMult: 1.04,
    accelMult: 1.06,
    staminaCost: 0.06,
    staminaRestore: 0,
    debuffTarget: 'nearby',
    debuffSpeedMult: 0.83,
    debuffStaminaDrain: 0.2,
    debuffDuration: 2.8,
    auraColor: '#ff2a2a',
    badgeBg: '#a61e4d',
    description: 'Tatapan tajam! Menguras stamina & memperlambat banyak lawan sekitar.'
  },
  {
    id: 'dominator',
    name: 'Dominator',
    jpName: '独占力',
    colorType: 'red',
    tier: 'red',
    category: 'Gold Debuff',
    phase: 'final',
    duration: 2.8,
    speedMult: 1.05,
    accelMult: 1.08,
    staminaCost: 0.06,
    staminaRestore: 0,
    debuffTarget: 'ahead',
    debuffSpeedMult: 0.82,
    debuffStaminaDrain: 0.18,
    debuffDuration: 2.8,
    auraColor: '#ff2a2a',
    badgeBg: '#a61e4d',
    description: 'Dominasi penuh! Memperlambat lawan di depan pada trek akhir.'
  },

  // --- SPECIAL / UNIQUE CHARACTER SKILLS (RAINBOW) ---
  {
    id: 'shooting_star',
    name: 'Shooting Star',
    jpName: 'シューティングスター',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'final',
    duration: 3.1,
    speedMult: 1.25,
    accelMult: 1.35,
    staminaCost: 0.08,
    staminaRestore: 0,
    auraColor: '#e599f7',
    badgeBg: '#862e9c',
    description: 'Skill Spesial: Melesat bagai bintang jatuh saat menyalip!'
  },
  {
    id: 'view_from_lead',
    name: 'The View from the Lead Is Mine!',
    jpName: '先頭の景色は譲らない…！',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'mid',
    duration: 3.1,
    speedMult: 1.24,
    accelMult: 1.32,
    staminaCost: 0.08,
    staminaRestore: 0,
    auraColor: '#66d9e8',
    badgeBg: '#0b7285',
    description: 'Skill Spesial: Mempertahankan posisi terdepan tanpa kompromi!'
  },
  {
    id: 'certain_victory',
    name: 'Certain Victory',
    jpName: '究極テイオーステップ',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'final',
    duration: 3.1,
    speedMult: 1.26,
    accelMult: 1.36,
    staminaCost: 0.09,
    staminaRestore: 0,
    auraColor: '#74c0fc',
    badgeBg: '#1864ab',
    description: 'Skill Spesial: Langkah sang juara di lintasan lurus terakhir!'
  },
  {
    id: 'anchors_aweigh',
    name: "Anchors Aweigh!",
    jpName: '不沈艦、抜錨ォッ！',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'mid',
    duration: 3.2,
    speedMult: 1.23,
    accelMult: 1.3,
    staminaCost: 0.07,
    staminaRestore: 0.08,
    auraColor: '#ff8787',
    badgeBg: '#c92a2a',
    description: 'Skill Spesial: Kapal tak tenggelam menyerbu dari barisan belakang!'
  },
  {
    id: 'red_ace',
    name: 'Red Ace',
    jpName: 'ブリリアント・レッドエース',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'final',
    duration: 3.0,
    speedMult: 1.24,
    accelMult: 1.34,
    staminaCost: 0.08,
    staminaRestore: 0,
    auraColor: '#ff6b6b',
    badgeBg: '#b02a37',
    description: 'Skill Spesial: Sang Ace nomor satu melesat menuju garis finis!'
  },
  {
    id: 'triumphant_pulse',
    name: 'Triumphant Pulse',
    jpName: '勝利の鼓動',
    colorType: 'unique',
    tier: 'unique',
    category: 'Special',
    phase: 'final',
    duration: 3.2,
    speedMult: 1.27,
    accelMult: 1.38,
    staminaCost: 0.09,
    staminaRestore: 0,
    auraColor: '#b197fc',
    badgeBg: '#5f3dc4',
    description: 'Skill Spesial: Detak kemenangan di 200m terakhir!'
  }
];

// Green Passive Skills (always active if race conditions match!)
export const GREEN_SKILLS = [
  { id: 'turf_runner', name: 'Turf Runner ○', match: (arena) => arena.surface === 'Turf', speedBonus: 1.035, staminaBonus: 1.0 },
  { id: 'dirt_runner', name: 'Dirt Runner ○', match: (arena) => arena.surface === 'Dirt', speedBonus: 1.045, staminaBonus: 1.0 },
  { id: 'sunny_days', name: 'Sunny Days ○', match: (_a, w) => w.id === 'sunny', speedBonus: 1.03, staminaBonus: 1.0 },
  { id: 'rainy_days', name: 'Rainy Days ○', match: (_a, w) => w.id === 'rainy', speedBonus: 1.05, staminaBonus: 0.85 },
  { id: 'snowy_days', name: 'Snowy Days ○', match: (_a, w) => w.id === 'snowy', speedBonus: 1.045, staminaBonus: 0.88 },
  { id: 'wet_conditions', name: 'Wet Conditions ○', match: (_a, w) => w.id === 'rainy' || w.id === 'snowy', speedBonus: 1.04, staminaBonus: 0.9 },
  { id: 'firm_conditions', name: 'Firm Conditions ○', match: (_a, w) => w.id === 'sunny' || w.id === 'cloudy', speedBonus: 1.03, staminaBonus: 1.0 },
  { id: 'long_runner', name: 'Long-Distance ○', match: (_a, _w, d) => d.id === 'long' || d.id === 'medium', speedBonus: 1.03, staminaBonus: 0.86 },
  { id: 'sprint_runner', name: 'Sprint ○', match: (_a, _w, d) => d.id === 'sprint' || d.id === 'mile', speedBonus: 1.04, staminaBonus: 1.0 }
];

const RANKS = ['S', 'A', 'A', 'B', 'B', 'C'];
function pickRank() {
  return RANKS[Math.floor(Math.random() * RANKS.length)];
}

export function generateRandomInnateProfile() {
  const shuffledGreen = [...GREEN_SKILLS].sort(() => Math.random() - 0.5);
  const innateGreens = shuffledGreen.slice(0, 2);

  const nonUniquePool = UMA_SKILLS.filter((s) => s.colorType !== 'unique');
  const redPool = nonUniquePool.filter((s) => s.colorType === 'red');
  const bluePool = nonUniquePool.filter((s) => s.colorType === 'blue');
  const speedPool = nonUniquePool.filter((s) => s.colorType === 'yellow' || s.colorType === 'gold');
  const uniquePool = UMA_SKILLS.filter((s) => s.colorType === 'unique');

  // Every horse gets a fair random loadout at race start:
  // 2 Green Passives + 2-3 Speed/Gold/Blue + chance of Red Debuff + 1 Special Unique Skill
  const activeLoadout = [];
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

  activeLoadout.push(pickOne(speedPool));
  activeLoadout.push(pickOne(speedPool));
  if (Math.random() < 0.65) activeLoadout.push(pickOne(bluePool));
  if (Math.random() < 0.55) activeLoadout.push(pickOne(redPool));
  const uniqueSkill = pickOne(uniquePool);
  activeLoadout.push(uniqueSkill);

  // Deduplicate by id
  const uniqueMap = new Map();
  activeLoadout.forEach((s) => uniqueMap.set(s.id, s));

  return {
    turfRank: pickRank(),
    dirtRank: pickRank(),
    distancePref: ['sprint', 'mile', 'medium', 'long'][Math.floor(Math.random() * 4)],
    greenSkills: innateGreens,
    activeLoadout: Array.from(uniqueMap.values()),
    signatureSkill: uniqueSkill
  };
}

export function pickRandomSkillFromLoadout(loadout, phase, alreadyUsedIds) {
  if (!loadout || loadout.length === 0) return null;
  const candidates = loadout.filter(
    (s) => s.phase === phase && !alreadyUsedIds.has(s.id)
  );
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function pickAnyUnusedSkillFromLoadout(loadout, alreadyUsedIds) {
  if (!loadout || loadout.length === 0) return null;
  const unused = loadout.filter((s) => !alreadyUsedIds.has(s.id));
  if (unused.length === 0) return null;
  // Prioritize Special/Unique, Gold, Red Debuff, Blue Recovery, then Yellow
  const priority = { unique: 0, gold: 1, red: 2, blue: 3, yellow: 4 };
  unused.sort((a, b) => (priority[a.colorType] ?? 5) - (priority[b.colorType] ?? 5));
  return unused[0];
}

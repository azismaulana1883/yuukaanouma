// 3 Iconic Uma Musume Racecourse Arenas (Tokyo, Nakayama, Oi Night Dirt)

export const ARENAS = [
  {
    id: 'tokyo',
    name: 'Tokyo Racecourse (東京競馬場)',
    shortName: 'Tokyo Turf',
    surface: 'Turf',
    direction: 'Counter-Clockwise',
    directionSign: 1, // +1 = counter-clockwise
    trackWidth: 16,
    skyColor: '#b7daf5',
    fogColor: '#cde5f7',
    ambientIntensity: 0.95,
    sunIntensity: 1.35,
    isNight: false,
    surfaceColor: '#2d7a47',
    infieldColor: '#3a8c54',
    outerGrassColor: '#48965d',
    railColor: '#f5f5f2',
    description: 'Lintasan rumput lebar berlawanan arah jarum jam dengan homestretch panjang & pohon sakura.',
    // Control points for CatmullRomCurve3 (closed oval with wide sweeping turns)
    controlPoints: [
      [0, 0, 42],
      [48, 0, 42],
      [82, 0, 22],
      [82, 0, -22],
      [48, 0, -42],
      [0, 0, -42],
      [-48, 0, -42],
      [-82, 0, -22],
      [-82, 0, 22],
      [-48, 0, 42]
    ],
    // Start & Finish t along the closed curve (0..1)
    startT: 0.94,
    totalProgress: 1.0 // 1 full lap
  },
  {
    id: 'nakayama',
    name: 'Nakayama Racecourse (中山競馬場)',
    shortName: 'Nakayama Turf',
    surface: 'Turf',
    direction: 'Counter-Clockwise',
    directionSign: 1,
    trackWidth: 15,
    skyColor: '#cbe0f2',
    fogColor: '#dce8f2',
    ambientIntensity: 0.9,
    sunIntensity: 1.25,
    isNight: false,
    surfaceColor: '#296e40',
    infieldColor: '#347d4b',
    outerGrassColor: '#47804e',
    railColor: '#f0efe9',
    description: 'Lintasan rumput dengan tikungan tajam dan tanjakan (slope) menjelang garis finis.',
    // Left-to-Right across bottom straightaway with uphill slope leading into finish
    controlPoints: [
      [-10, 2.2, 38],
      [28, 2.4, 37],
      [62, 1.1, 24],
      [76, 0.3, -4],
      [54, 0, -32],
      [10, 0, -38],
      [-42, 0, -38],
      [-74, 0, -20],
      [-76, 0, 14],
      [-52, 0.6, 36]
    ],
    startT: 0.96,
    totalProgress: 1.0
  },
  {
    id: 'oi',
    name: 'Oi Racecourse Twinkle (大井競馬場)',
    shortName: 'Oi Night Dirt',
    surface: 'Dirt',
    direction: 'Counter-Clockwise',
    directionSign: 1,
    trackWidth: 16,
    skyColor: '#0e1626',
    fogColor: '#111b2e',
    ambientIntensity: 0.55,
    sunIntensity: 1.1,
    isNight: true,
    surfaceColor: '#b88b5a',
    infieldColor: '#1f4d36',
    outerGrassColor: '#192a24',
    railColor: '#e8e4d8',
    description: 'Balapan malam Twinkle Series di lintasan pasir (Dirt) dengan lampu sorot stadion.',
    // Left-to-Right across bottom straightaway
    controlPoints: [
      [0, 0, 40],
      [50, 0, 40],
      [80, 0, 18],
      [80, 0, -18],
      [50, 0, -40],
      [0, 0, -40],
      [-50, 0, -40],
      [-80, 0, -18],
      [-80, 0, 18],
      [-50, 0, 40]
    ],
    startT: 0.95,
    totalProgress: 1.0
  }
];

export const DISTANCES = [
  {
    id: 'sprint',
    label: 'Sprint (1200m)',
    shortLabel: 'Sprint',
    staminaDrainMult: 0.72,
    speedBaseMult: 1.05,
    description: 'Jarak pendek — laju awal cepat & stamina irit.'
  },
  {
    id: 'mile',
    label: 'Mile (1600m)',
    shortLabel: 'Mile',
    staminaDrainMult: 0.9,
    speedBaseMult: 1.02,
    description: 'Jarak menengah-pendek — seimbang di tikungan & lurus.'
  },
  {
    id: 'medium',
    label: 'Medium (2200m)',
    shortLabel: 'Medium',
    staminaDrainMult: 1.08,
    speedBaseMult: 1.0,
    description: 'Jarak klasik Derby — butuh ritme & skill tikungan.'
  },
  {
    id: 'long',
    label: 'Long (3000m)',
    shortLabel: 'Long',
    staminaDrainMult: 1.35,
    speedBaseMult: 0.97,
    description: 'Jarak jauh — menguji stamina penuh & skill pemulihan.'
  }
];

export const WEATHERS = [
  {
    id: 'sunny',
    label: 'Cerah (Sunny)',
    condition: 'Firm',
    staminaDrainMult: 1.0,
    speedMult: 1.01,
    skyTint: null,
    particleType: null
  },
  {
    id: 'cloudy',
    label: 'Berawan (Cloudy)',
    condition: 'Good',
    staminaDrainMult: 1.02,
    speedMult: 1.0,
    skyTint: '#9fb0bf',
    particleType: null
  },
  {
    id: 'rainy',
    label: 'Hujan (Rainy)',
    condition: 'Heavy',
    staminaDrainMult: 1.18,
    speedMult: 0.96,
    skyTint: '#5c6b78',
    particleType: 'rain'
  },
  {
    id: 'snowy',
    label: 'Salju (Snowy)',
    condition: 'Soft',
    staminaDrainMult: 1.14,
    speedMult: 0.97,
    skyTint: '#b8c6d4',
    particleType: 'snow'
  }
];

export const COAT_PALETTES = [
  { name: 'Chestnut', body: '#8b4513', mane: '#3b1c0a' },
  { name: 'Bay', body: '#6b361a', mane: '#181412' },
  { name: 'Black', body: '#242224', mane: '#101012' },
  { name: 'Grey', body: '#b7b9bd', mane: '#5c5e63' },
  { name: 'Palomino', body: '#c89548', mane: '#f2e8cf' },
  { name: 'Dark Bay', body: '#4a291a', mane: '#121010' },
  { name: 'Roan', body: '#7c5c55', mane: '#2b1e1b' },
  { name: 'White', body: '#eae7df', mane: '#d1ccc0' }
];

export const SILK_COLORS = [
  '#d9381e',
  '#1d5d8f',
  '#0f5132',
  '#c89b3c',
  '#8b2f8e',
  '#e06d1b',
  '#1f8a8a',
  '#c2255c',
  '#3b5bdb',
  '#2b8a3e',
  '#ae3ec9',
  '#d9480f'
];

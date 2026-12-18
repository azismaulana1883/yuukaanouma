import * as THREE from 'three';

// 36 Authentic Uma Musume: Pretty Derby character designs (from Umamusume Wiki)
export const ANIME_CHAR_PRESETS = [
  { id: 'special_week', name: 'Special Week', hair: '#5c3c4c', hairAccent: '#f8f9fa', hairStyle: 'bob', eye: '#a663cc', outfit: '#4a2564', outfitTrim: '#f783ac', skirt: '#ffffff', ribbon: '#7950f2', hat: null, seasonal: 'summer' },
  { id: 'silence_suzuka', name: 'Silence Suzuka', hair: '#d95326', hairAccent: '#ffffff', hairStyle: 'long', eye: '#22b8cf', outfit: '#ffffff', outfitTrim: '#2b8a3e', skirt: '#ffffff', ribbon: '#fcc419', hat: 'headband', seasonal: 'summer' },
  { id: 'tokai_teio', name: 'Tokai Teio', hair: '#6b4226', hairAccent: '#ffffff', hairStyle: 'ponytail', eye: '#339af0', outfit: '#1d5d8f', outfitTrim: '#f783ac', skirt: '#194a73', ribbon: '#ff8787', hat: null, seasonal: 'festival' },
  { id: 'gold_ship', name: 'Gold Ship', hair: '#ced4da', hairAccent: '#adb5bd', hairStyle: 'long', eye: '#a63a50', outfit: '#c92a2a', outfitTrim: '#fcc419', skirt: '#c92a2a', ribbon: '#7950f2', hat: 'golshi_cap', seasonal: 'summer' },
  { id: 'daiwa_scarlet', name: 'Daiwa Scarlet', hair: '#a64b3b', hairAccent: '#339af0', hairStyle: 'twintails', eye: '#c92a2a', outfit: '#1864ab', outfitTrim: '#fcc419', skirt: '#1864ab', ribbon: '#e03131', hat: 'tiara', seasonal: 'christmas' },
  { id: 'mejiro_mcqueen', name: 'Mejiro McQueen', hair: '#d0bfff', hairAccent: '#865e4c', hairStyle: 'long', eye: '#7048e8', outfit: '#ffffff', outfitTrim: '#12b886', skirt: '#e6fcf5', ribbon: '#12b886', hat: null, seasonal: 'summer' },
  { id: 'oguri_cap', name: 'Oguri Cap', hair: '#adb5bd', hairAccent: '#868e96', hairStyle: 'long', eye: '#4c6ef5', outfit: '#1c2541', outfitTrim: '#fcc419', skirt: '#ffffff', ribbon: '#339af0', hat: 'clip', seasonal: 'christmas' },
  { id: 'vodka', name: 'Vodka', hair: '#3d2b1f', hairAccent: '#fcc419', hairStyle: 'ponytail', eye: '#e67700', outfit: '#212529', outfitTrim: '#fcc419', skirt: '#343a40', ribbon: '#fcc419', hat: null, seasonal: 'christmas' },
  { id: 'rice_shower', name: 'Rice Shower', hair: '#3b3355', hairAccent: '#748ffc', hairStyle: 'long', eye: '#a61e4d', outfit: '#1e2749', outfitTrim: '#74c0fc', skirt: '#2b3a67', ribbon: '#1c7ed6', hat: 'tiara', seasonal: 'halloween' },
  { id: 'haru_urara', name: 'Haru Urara', hair: '#ff99c8', hairAccent: '#fcf6bd', hairStyle: 'bob', eye: '#e64980', outfit: '#f06595', outfitTrim: '#ffffff', skirt: '#ffdeeb', ribbon: '#ff6b6b', hat: null, seasonal: 'festival' },
  { id: 'symboli_rudolf', name: 'Symboli Rudolf', hair: '#3b2820', hairAccent: '#d9480f', hairStyle: 'long', eye: '#2b8a3e', outfit: '#0b4f32', outfitTrim: '#fcc419', skirt: '#ffffff', ribbon: '#d9381e', hat: null, seasonal: 'festival' },
  { id: 'maruzensky', name: 'Maruzensky', hair: '#7f3c2c', hairAccent: '#ff8787', hairStyle: 'long', eye: '#22b8cf', outfit: '#c92a2a', outfitTrim: '#212529', skirt: '#212529', ribbon: '#fcc419', hat: null, seasonal: 'summer' },
  { id: 'agnes_tachyon', name: 'Agnes Tachyon', hair: '#6e5041', hairAccent: '#adb5bd', hairStyle: 'bob', eye: '#e03131', outfit: '#f8f9fa', outfitTrim: '#2b8a3e', skirt: '#343a40', ribbon: '#12b886', hat: null, seasonal: 'halloween' },
  { id: 'kitasan_black', name: 'Kitasan Black', hair: '#212529', hairAccent: '#e03131', hairStyle: 'ponytail', eye: '#e03131', outfit: '#d9381e', outfitTrim: '#fcc419', skirt: '#212529', ribbon: '#fcc419', hat: null, seasonal: 'festival' },
  { id: 'tamamo_cross', name: 'Tamamo Cross', hair: '#dee2e6', hairAccent: '#339af0', hairStyle: 'ponytail', eye: '#1c7ed6', outfit: '#1971c2', outfitTrim: '#ffffff', skirt: '#ffffff', ribbon: '#fcc419', hat: 'headband', seasonal: 'halloween' },
  { id: 'mihono_bourbon', name: 'Mihono Bourbon', hair: '#e8590c', hairAccent: '#4dabf7', hairStyle: 'twintails', eye: '#37b24d', outfit: '#1864ab', outfitTrim: '#ffd43b', skirt: '#212529', ribbon: '#22b8cf', hat: null, seasonal: 'christmas' },

  // --- 20 NEW UMA MUSUME CHARACTERS ---
  { id: 'satono_diamond', name: 'Satono Diamond', hair: '#7c5338', hairAccent: '#20c997', hairStyle: 'long', eye: '#12b886', outfit: '#0ca678', outfitTrim: '#fcc419', skirt: '#ffffff', ribbon: '#20c997', hat: 'tiara', seasonal: 'festival' },
  { id: 'tm_opera_o', name: 'T.M. Opera O', hair: '#e8590c', hairAccent: '#ffd43b', hairStyle: 'bob', eye: '#1971c2', outfit: '#c92a2a', outfitTrim: '#ffd43b', skirt: '#ffffff', ribbon: '#fcc419', hat: 'crown', seasonal: 'festival' },
  { id: 'narita_brian', name: 'Narita Brian', hair: '#2b2438', hairAccent: '#c92a2a', hairStyle: 'long', eye: '#e03131', outfit: '#1f242d', outfitTrim: '#d9381e', skirt: '#2b2d42', ribbon: '#c92a2a', hat: null, seasonal: 'christmas' },
  { id: 'grass_wonder', name: 'Grass Wonder', hair: '#9c6644', hairAccent: '#40c057', hairStyle: 'long', eye: '#37b24d', outfit: '#1d5d8f', outfitTrim: '#ffffff', skirt: '#ffffff', ribbon: '#40c057', hat: null, seasonal: 'festival' },
  { id: 'el_condor_pasa', name: 'El Condor Pasa', hair: '#6b4423', hairAccent: '#fcc419', hairStyle: 'twintails', eye: '#e8590c', outfit: '#d9381e', outfitTrim: '#fcc419', skirt: '#1864ab', ribbon: '#fcc419', hat: 'luchador_mask', seasonal: 'halloween' },
  { id: 'mayano_top_gun', name: 'Mayano Top Gun', hair: '#f76707', hairAccent: '#ffe066', hairStyle: 'bob', eye: '#e67700', outfit: '#6f4e37', outfitTrim: '#fcc419', skirt: '#212529', ribbon: '#ff922b', hat: 'goggles', seasonal: 'halloween' },
  { id: 'nice_nature', name: 'Nice Nature', hair: '#8d493a', hairAccent: '#51cf66', hairStyle: 'ponytail', eye: '#2b8a3e', outfit: '#2b8a3e', outfitTrim: '#e03131', skirt: '#ffffff', ribbon: '#ff6b6b', hat: null, seasonal: 'christmas' },
  { id: 'twin_turbo', name: 'Twin Turbo', hair: '#228be6', hairAccent: '#f06595', hairStyle: 'twintails', eye: '#fcc419', outfit: '#fcc419', outfitTrim: '#1c7ed6', skirt: '#1c7ed6', ribbon: '#f06595', hat: 'goggles', seasonal: 'summer' },
  { id: 'manhattan_cafe', name: 'Manhattan Cafe', hair: '#1a1b1e', hairAccent: '#ced4da', hairStyle: 'long', eye: '#fcc419', outfit: '#212529', outfitTrim: '#e9ecef', skirt: '#141517', ribbon: '#adb5bd', hat: null, seasonal: 'halloween' },
  { id: 'seiun_sky', name: 'Seiun Sky', hair: '#96f2d7', hairAccent: '#ffffff', hairStyle: 'bob', eye: '#12b886', outfit: '#74c0fc', outfitTrim: '#ffffff', skirt: '#e7f5ff', ribbon: '#38d9a9', hat: 'casual_cap', seasonal: 'summer' },
  { id: 'king_halo', name: 'King Halo', hair: '#8c5a3c', hairAccent: '#fcc419', hairStyle: 'long', eye: '#2b8a3e', outfit: '#1864ab', outfitTrim: '#40c057', skirt: '#ffffff', ribbon: '#fcc419', hat: null, seasonal: 'summer' },
  { id: 'sakura_bakushin_o', name: 'Sakura Bakushin O', hair: '#e8590c', hairAccent: '#ff6b6b', hairStyle: 'bob', eye: '#e03131', outfit: '#e03131', outfitTrim: '#ffffff', skirt: '#ffffff', ribbon: '#ff8787', hat: 'headband', seasonal: 'festival' },
  { id: 'super_creek', name: 'Super Creek', hair: '#9c7a5b', hairAccent: '#74c0fc', hairStyle: 'long', eye: '#339af0', outfit: '#ffffff', outfitTrim: '#4dabf7', skirt: '#e7f5ff', ribbon: '#339af0', hat: null, seasonal: 'halloween' },
  { id: 'biwa_hayahide', name: 'Biwa Hayahide', hair: '#ced4da', hairAccent: '#7950f2', hairStyle: 'long', eye: '#5f3dc4', outfit: '#5f3dc4', outfitTrim: '#ffffff', skirt: '#ffffff', ribbon: '#7950f2', hat: 'glasses', seasonal: 'christmas' },
  { id: 'winning_ticket', name: 'Winning Ticket', hair: '#7f4f24', hairAccent: '#339af0', hairStyle: 'bob', eye: '#1c7ed6', outfit: '#228be6', outfitTrim: '#fcc419', skirt: '#ffffff', ribbon: '#fcc419', hat: 'headband', seasonal: 'summer' },
  { id: 'eishin_flash', name: 'Eishin Flash', hair: '#212529', hairAccent: '#e03131', hairStyle: 'long', eye: '#c92a2a', outfit: '#1a1b1e', outfitTrim: '#c92a2a', skirt: '#2b2d42', ribbon: '#e03131', hat: null, seasonal: 'halloween' },
  { id: 'curren_chan', name: 'Curren Chan', hair: '#b08968', hairAccent: '#ff8787', hairStyle: 'twintails', eye: '#e64980', outfit: '#f06595', outfitTrim: '#212529', skirt: '#212529', ribbon: '#ffdeeb', hat: null, seasonal: 'christmas' },
  { id: 'smart_falcon', name: 'Smart Falcon', hair: '#a45a46', hairAccent: '#ff6b6b', hairStyle: 'ponytail', eye: '#e64980', outfit: '#e03131', outfitTrim: '#ffffff', skirt: '#ffdeeb', ribbon: '#fcc419', hat: null, seasonal: 'summer' },
  { id: 'sweep_tosho', name: 'Sweep Tosho', hair: '#7950f2', hairAccent: '#fcc419', hairStyle: 'long', eye: '#ae3ec9', outfit: '#5f3dc4', outfitTrim: '#fcc419', skirt: '#3b2869', ribbon: '#fcc419', hat: 'witch_hat', seasonal: 'halloween' },
  { id: 'matikanetannhauser', name: 'Matikanetannhauser', hair: '#8d5b4c', hairAccent: '#339af0', hairStyle: 'bob', eye: '#1971c2', outfit: '#1c7ed6', outfitTrim: '#e03131', skirt: '#ffffff', ribbon: '#e03131', hat: 'casual_cap', seasonal: 'festival' }
];

// 4 Outfit Variants per character => 36 * 4 = 144 unique character+costume combinations!
const SEASONAL_THEMES = {
  christmas: { outfit: '#c92a2a', outfitTrim: '#ffffff', skirt: '#f8f9fa', ribbon: '#2b8a3e', label: 'Christmas' },
  summer: { outfit: '#22b8cf', outfitTrim: '#ffd43b', skirt: '#ffffff', ribbon: '#ff6b6b', label: 'Summer' },
  halloween: { outfit: '#5f3dc4', outfitTrim: '#f76707', skirt: '#212529', ribbon: '#f76707', label: 'Halloween' },
  festival: { outfit: '#d9381e', outfitTrim: '#fcc419', skirt: '#fff3bf', ribbon: '#fcc419', label: 'Festival' }
};

function applyOutfitVariant(charPreset, variantId) {
  if (variantId === 'signature') {
    return { ...charPreset, spriteKey: `${charPreset.id}__signature`, variantLabel: 'Signature' };
  }
  if (variantId === 'tracen_uniform') {
    return {
      ...charPreset,
      outfit: '#1f7a4c',
      outfitTrim: '#ffffff',
      skirt: '#1e3a5f',
      ribbon: '#e03131',
      spriteKey: `${charPreset.id}__tracen`,
      variantLabel: 'Tracen Uniform'
    };
  }
  if (variantId === 'tracen_gym') {
    return {
      ...charPreset,
      outfit: '#e03131',
      outfitTrim: '#ffffff',
      skirt: '#1d5d8f',
      ribbon: '#ffd43b',
      spriteKey: `${charPreset.id}__gym`,
      variantLabel: 'Tracksuit'
    };
  }
  // Seasonal Alt (Christmas / Summer / Halloween / Festival)
  const theme = SEASONAL_THEMES[charPreset.seasonal] || SEASONAL_THEMES.summer;
  return {
    ...charPreset,
    outfit: theme.outfit,
    outfitTrim: theme.outfitTrim,
    skirt: theme.skirt,
    ribbon: theme.ribbon,
    spriteKey: `${charPreset.id}__${charPreset.seasonal}`,
    variantLabel: theme.label
  };
}

const VARIANT_ORDER = ['signature', 'tracen_uniform', 'seasonal_alt', 'tracen_gym'];

export const ALL_UNIQUE_ANIME_PRESETS = VARIANT_ORDER.flatMap((variantId) =>
  ANIME_CHAR_PRESETS.map((c) => applyOutfitVariant(c, variantId))
);

/**
 * Generates an array of unique (Character + Outfit) presets for up to 144 participants
 * so no two participants ever share the same character & outfit combination.
 */
export function pickUniqueAnimePresets(count) {
  const pool = [...ALL_UNIQUE_ANIME_PRESETS];
  // Shuffle within groups or full pool? Shuffle full pool so every race looks fresh & varied!
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[i % pool.length]);
  }
  return result;
}

function drawAnimeFrame(ctx, preset, frameIdx) {
  ctx.clearRect(0, 0, 256, 256);
  const stridePhase = (frameIdx / 4) * Math.PI * 2;
  const bounceY = Math.abs(Math.sin(stridePhase)) * -10;
  const legSwing = Math.sin(stridePhase) * 24;
  const armSwing = Math.cos(stridePhase) * 18;

  ctx.save();
  ctx.translate(128, 138 + bounceY);

  // Flowing Horse Tail
  ctx.save();
  ctx.translate(-26, 22);
  ctx.rotate(-0.35 + Math.sin(stridePhase) * 0.18);
  ctx.fillStyle = preset.hair;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-50, -10, -60, 20);
  ctx.quadraticCurveTo(-30, 34, 0, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Back Hair Styles
  ctx.fillStyle = preset.hair;
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3.5;

  if (preset.hairStyle === 'long') {
    ctx.beginPath();
    ctx.moveTo(-36, -52);
    ctx.quadraticCurveTo(-52, 8, -36, 46);
    ctx.lineTo(14, 42);
    ctx.quadraticCurveTo(28, -10, 22, -52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (preset.hairStyle === 'twintails') {
    ctx.beginPath();
    ctx.ellipse(-38, -14, 16, 42, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = preset.hairAccent;
    ctx.beginPath();
    ctx.arc(-28, -46, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (preset.hairStyle === 'ponytail') {
    ctx.beginPath();
    ctx.ellipse(-36, -24, 15, 36, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = preset.ribbon;
    ctx.beginPath();
    ctx.arc(-24, -50, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.ellipse(-8, -32, 42, 42, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Back Leg
  ctx.save();
  ctx.translate(-6, 40);
  ctx.rotate((-legSwing * Math.PI) / 180);
  ctx.fillStyle = '#ffe3cf';
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 34, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = preset.outfit;
  ctx.beginPath();
  ctx.roundRect(-8, 26, 20, 12, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Front Leg
  ctx.save();
  ctx.translate(8, 40);
  ctx.rotate((legSwing * Math.PI) / 180);
  ctx.fillStyle = '#ffe3cf';
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 34, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = preset.outfit;
  ctx.beginPath();
  ctx.roundRect(-8, 26, 20, 12, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Racing Dress / Skirt
  ctx.fillStyle = preset.skirt;
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-19, 14);
  ctx.lineTo(19, 14);
  ctx.lineTo(31, 45);
  ctx.lineTo(-31, 45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Upper Outfit
  ctx.fillStyle = preset.outfit;
  ctx.beginPath();
  ctx.moveTo(-18, -2);
  ctx.lineTo(18, -2);
  ctx.lineTo(22, 22);
  ctx.lineTo(-22, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Signature Trim / Stripe
  ctx.fillStyle = preset.outfitTrim;
  ctx.fillRect(-16, 4, 32, 6);

  // White Collar & Neck Ribbon
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-13, -2);
  ctx.lineTo(13, -2);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = preset.ribbon;
  ctx.beginPath();
  ctx.arc(0, 11, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Front Arm
  ctx.save();
  ctx.translate(6, 6);
  ctx.rotate((armSwing * Math.PI) / 180);
  ctx.fillStyle = '#ffe3cf';
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 26, 6);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Head
  ctx.fillStyle = '#ffe8d6';
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(4, -36, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // El Condor Pasa Luchador Mask accent
  if (preset.hat === 'luchador_mask') {
    ctx.fillStyle = '#d9381e';
    ctx.beginPath();
    ctx.arc(4, -44, 34, Math.PI * 1.0, Math.PI * 2.0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fcc419';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Anime Eyes
  const drawEye = (ex, ey, scaleX) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.scale(scaleX, 1);
    ctx.fillStyle = preset.eye;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#181a18';
    ctx.beginPath();
    ctx.arc(0, -1, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-2, -4, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawEye(2, -32, 0.9);
  drawEye(24, -32, 1.0);

  // Glasses (Biwa Hayahide)
  if (preset.hat === 'glasses') {
    ctx.strokeStyle = '#212529';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-6, -40, 16, 14);
    ctx.strokeRect(16, -40, 16, 14);
    ctx.beginPath();
    ctx.moveTo(10, -34);
    ctx.lineTo(16, -34);
    ctx.stroke();
  }

  // Blush & Smile
  ctx.fillStyle = 'rgba(255, 107, 129, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-4, -21, 6, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(27, -21, 6, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#8b3a3a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(14, -21, 5, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // Bangs
  ctx.fillStyle = preset.hair;
  ctx.strokeStyle = '#181a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(4, -44, 37, Math.PI * 0.95, Math.PI * 2.05);
  ctx.lineTo(30, -34);
  ctx.lineTo(18, -46);
  ctx.lineTo(4, -32);
  ctx.lineTo(-10, -45);
  ctx.lineTo(-26, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Signature Bangs Streak
  if (
    preset.id === 'special_week' ||
    preset.id === 'tokai_teio' ||
    preset.id === 'vodka' ||
    preset.id === 'twin_turbo'
  ) {
    ctx.fillStyle = preset.hairAccent;
    ctx.beginPath();
    ctx.moveTo(8, -56);
    ctx.lineTo(18, -32);
    ctx.lineTo(6, -34);
    ctx.closePath();
    ctx.fill();
  }

  // Iconic Horse Ears (Umamimi)
  const drawEar = (x, y, rot, hasRibbon) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = preset.hair;
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(0, -34, 10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffa8a8';
    ctx.beginPath();
    ctx.moveTo(-5, -2);
    ctx.quadraticCurveTo(0, -22, 5, -2);
    ctx.closePath();
    ctx.fill();

    if (hasRibbon) {
      ctx.fillStyle = preset.ribbon;
      ctx.beginPath();
      ctx.arc(0, -6, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };

  drawEar(-14, -72, -0.25, false);
  drawEar(20, -72, 0.22, true);

  // Signature Hats / Headbands / Crowns
  if (preset.hat === 'golshi_cap') {
    ctx.fillStyle = '#5c3c24';
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-16, -92, 36, 24, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fcc419';
    ctx.beginPath();
    ctx.arc(4, -80, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (preset.hat === 'headband') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(4, -44, 34, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (preset.hat === 'tiara' || preset.hat === 'crown') {
    ctx.fillStyle = '#fcc419';
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -70);
    ctx.lineTo(-4, -86);
    ctx.lineTo(4, -76);
    ctx.lineTo(12, -86);
    ctx.lineTo(18, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (preset.hat === 'witch_hat') {
    ctx.fillStyle = '#3b2869';
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-22, -70);
    ctx.lineTo(28, -70);
    ctx.lineTo(4, -104);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (preset.hat === 'goggles') {
    ctx.fillStyle = '#fcc419';
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-14, -74, 16, 11, 4);
    ctx.roundRect(6, -74, 16, 11, 4);
    ctx.fill();
    ctx.stroke();
  } else if (preset.hat === 'casual_cap') {
    ctx.fillStyle = preset.outfit;
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(4, -70, 22, Math.PI, Math.PI * 2);
    ctx.lineTo(36, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

const SPRITE_CACHE = new Map();

export function createAnimeSpriteTextures(preset) {
  const textures = [];
  for (let i = 0; i < 4; i++) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.scale(0.5, 0.5);
    drawAnimeFrame(ctx, preset, i);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    textures.push(tex);
  }
  return textures;
}

export function getCachedAnimeSpriteTextures(preset) {
  const key = preset.spriteKey || preset.id || preset.name;
  if (!SPRITE_CACHE.has(key)) {
    SPRITE_CACHE.set(key, createAnimeSpriteTextures(preset));
  }
  return SPRITE_CACHE.get(key);
}

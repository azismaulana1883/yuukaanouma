import * as THREE from 'three';

// Authentic Uma Musume: Pretty Derby character designs (from Umamusume Wiki)
export const ANIME_CHAR_PRESETS = [
  {
    id: 'special_week',
    name: 'Special Week',
    hair: '#5c3c4c',
    hairAccent: '#f8f9fa', // White swoop bangs
    hairStyle: 'bob',
    eye: '#a663cc',
    outfit: '#4a2564',
    outfitTrim: '#f783ac',
    skirt: '#ffffff',
    ribbon: '#7950f2',
    hat: null
  },
  {
    id: 'silence_suzuka',
    name: 'Silence Suzuka',
    hair: '#d95326',
    hairAccent: '#ffffff', // White headband
    hairStyle: 'long',
    eye: '#22b8cf',
    outfit: '#ffffff',
    outfitTrim: '#2b8a3e',
    skirt: '#ffffff',
    ribbon: '#fcc419',
    hat: 'headband'
  },
  {
    id: 'tokai_teio',
    name: 'Tokai Teio',
    hair: '#6b4226',
    hairAccent: '#ffffff', // White streak in bangs
    hairStyle: 'ponytail',
    eye: '#339af0',
    outfit: '#1d5d8f',
    outfitTrim: '#f783ac',
    skirt: '#194a73',
    ribbon: '#ff8787',
    hat: null
  },
  {
    id: 'gold_ship',
    name: 'Gold Ship',
    hair: '#ced4da',
    hairAccent: '#adb5bd',
    hairStyle: 'long',
    eye: '#a63a50',
    outfit: '#c92a2a',
    outfitTrim: '#fcc419',
    skirt: '#c92a2a',
    ribbon: '#7950f2',
    hat: 'golshi_cap' // Iconic cylindrical brown headstall hat
  },
  {
    id: 'daiwa_scarlet',
    name: 'Daiwa Scarlet',
    hair: '#a64b3b',
    hairAccent: '#339af0',
    hairStyle: 'twintails',
    eye: '#c92a2a',
    outfit: '#1864ab',
    outfitTrim: '#fcc419',
    skirt: '#1864ab',
    ribbon: '#e03131',
    hat: 'tiara'
  },
  {
    id: 'mejiro_mcqueen',
    name: 'Mejiro McQueen',
    hair: '#d0bfff',
    hairAccent: '#865e4c',
    hairStyle: 'long',
    eye: '#7048e8',
    outfit: '#ffffff',
    outfitTrim: '#12b886',
    skirt: '#e6fcf5',
    ribbon: '#12b886',
    hat: null
  },
  {
    id: 'oguri_cap',
    name: 'Oguri Cap',
    hair: '#adb5bd',
    hairAccent: '#868e96',
    hairStyle: 'long',
    eye: '#4c6ef5',
    outfit: '#1c2541',
    outfitTrim: '#fcc419',
    skirt: '#ffffff',
    ribbon: '#339af0',
    hat: 'clip'
  },
  {
    id: 'vodka',
    name: 'Vodka',
    hair: '#3d2b1f',
    hairAccent: '#fcc419',
    hairStyle: 'ponytail',
    eye: '#e67700',
    outfit: '#212529',
    outfitTrim: '#fcc419',
    skirt: '#343a40',
    ribbon: '#fcc419',
    hat: null
  },
  {
    id: 'rice_shower',
    name: 'Rice Shower',
    hair: '#3b3355',
    hairAccent: '#748ffc',
    hairStyle: 'long',
    eye: '#a61e4d',
    outfit: '#1e2749',
    outfitTrim: '#74c0fc',
    skirt: '#2b3a67',
    ribbon: '#1c7ed6',
    hat: 'tiara'
  },
  {
    id: 'haru_urara',
    name: 'Haru Urara',
    hair: '#ff99c8',
    hairAccent: '#fcf6bd',
    hairStyle: 'bob',
    eye: '#e64980',
    outfit: '#f06595',
    outfitTrim: '#ffffff',
    skirt: '#ffdeeb',
    ribbon: '#ff6b6b',
    hat: null
  },
  {
    id: 'symboli_rudolf',
    name: 'Symboli Rudolf',
    hair: '#3b2820',
    hairAccent: '#d9480f',
    hairStyle: 'long',
    eye: '#2b8a3e',
    outfit: '#0b4f32',
    outfitTrim: '#fcc419',
    skirt: '#ffffff',
    ribbon: '#d9381e',
    hat: null
  },
  {
    id: 'maruzensky',
    name: 'Maruzensky',
    hair: '#7f3c2c',
    hairAccent: '#ff8787',
    hairStyle: 'long',
    eye: '#22b8cf',
    outfit: '#c92a2a',
    outfitTrim: '#212529',
    skirt: '#212529',
    ribbon: '#fcc419',
    hat: null
  },
  {
    id: 'agnes_tachyon',
    name: 'Agnes Tachyon',
    hair: '#6e5041',
    hairAccent: '#adb5bd',
    hairStyle: 'bob',
    eye: '#e03131',
    outfit: '#f8f9fa',
    outfitTrim: '#2b8a3e',
    skirt: '#343a40',
    ribbon: '#12b886',
    hat: null
  },
  {
    id: 'kitasan_black',
    name: 'Kitasan Black',
    hair: '#212529',
    hairAccent: '#e03131',
    hairStyle: 'ponytail',
    eye: '#e03131',
    outfit: '#d9381e',
    outfitTrim: '#fcc419',
    skirt: '#212529',
    ribbon: '#fcc419',
    hat: null
  },
  {
    id: 'tamamo_cross',
    name: 'Tamamo Cross',
    hair: '#dee2e6',
    hairAccent: '#339af0',
    hairStyle: 'ponytail',
    eye: '#1c7ed6',
    outfit: '#1971c2',
    outfitTrim: '#ffffff',
    skirt: '#ffffff',
    ribbon: '#fcc419',
    hat: 'headband'
  },
  {
    id: 'mihono_bourbon',
    name: 'Mihono Bourbon',
    hair: '#e8590c',
    hairAccent: '#4dabf7',
    hairStyle: 'twintails',
    eye: '#37b24d',
    outfit: '#1864ab',
    outfitTrim: '#ffd43b',
    skirt: '#212529',
    ribbon: '#22b8cf',
    hat: null
  }
];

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
    // Flowing twin-tails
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
    // Bob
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

  // Signature Bangs Streak (Special Week / Tokai Teio / Vodka)
  if (preset.id === 'special_week' || preset.id === 'tokai_teio' || preset.id === 'vodka') {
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

  // Signature Hats / Headbands
  if (preset.hat === 'golshi_cap') {
    // Gold Ship's iconic cylindrical brown headstall hat with gold crest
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
  } else if (preset.hat === 'tiara') {
    ctx.fillStyle = '#fcc419';
    ctx.strokeStyle = '#181a18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -70);
    ctx.lineTo(4, -84);
    ctx.lineTo(16, -70);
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
  const key = preset.id || preset.name;
  if (!SPRITE_CACHE.has(key)) {
    SPRITE_CACHE.set(key, createAnimeSpriteTextures(preset));
  }
  return SPRITE_CACHE.get(key);
}

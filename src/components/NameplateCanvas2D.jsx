import * as THREE from 'three';

const _proj = new THREE.Vector3();

/**
 * Draws all participant nameplates, downward triangles, and active skill badges
 * onto a single 2D overlay canvas in one fast pass (0 DOM nodes).
 */
export function drawNameplates2D(canvas, racers, camera, runnerMode, raceStatus) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return;

  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (raceStatus === 'finished' || !racers || racers.length === 0) return;

  const isLargeCrowd = racers.length > 25;
  const baseY = runnerMode === 'anime' ? 3.2 : 2.15;
  const fontSize = 11;
  const pillH = 20;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';

  // Draw ALL participants back-to-front so every single Uma/Horse always has its nameplate
  const ordered = [...racers].sort((a, b) => b.rank - a.rank);

  for (let i = 0; i < ordered.length; i++) {
    const r = ordered[i];
    const staggerY = (r.gate % 3) * 0.36;
    _proj.set(r.worldPos.x, r.worldPos.y + baseY + staggerY, r.worldPos.z);
    _proj.project(camera);

    // Frustum cull behind camera or far off-screen
    if (_proj.z > 1 || _proj.x < -1.15 || _proj.x > 1.15 || _proj.y < -1.15 || _proj.y > 1.15) {
      continue;
    }

    const sx = (_proj.x * 0.5 + 0.5) * w;
    const sy = (-_proj.y * 0.5 + 0.5) * h;

    const gateStr = String(r.gate);
    if (r._nameW == null) {
      r._nameW = ctx.measureText(r.name).width;
    }
    const nameWidth = r._nameW;
    const gateBoxW = gateStr.length > 2 ? 24 : 18;
    const pillW = gateBoxW + nameWidth + 14;
    const px = sx - pillW / 2;
    const py = sy - pillH - 8;

    // Active skill badge above pill (or DEBUFF! / TIRED status)
    if (r.activeSkill) {
      const skillText =
        r.activeSkill.colorType === 'red'
          ? `DEBUFF: ${r.activeSkill.name}!`
          : `${r.activeSkill.name}!`;
      ctx.font = '700 10px "Barlow Condensed", sans-serif';
      const sw = ctx.measureText(skillText).width + 12;
      const sx0 = sx - sw / 2;
      const sy0 = py - 17;

      ctx.fillStyle = r.activeSkill.badgeBg || '#181a18';
      ctx.fillRect(sx0, sy0, sw, 15);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(skillText, sx, sy0 + 7.5);
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    } else if (r.debuffTimer > 0 || r.isFatigued) {
      const statusText = r.debuffTimer > 0 ? 'TERKENA DEBUFF!' : 'LELAH';
      ctx.font = '700 9px "Barlow Condensed", sans-serif';
      const sw = ctx.measureText(statusText).width + 10;
      const sx0 = sx - sw / 2;
      const sy0 = py - 16;

      ctx.fillStyle = r.debuffTimer > 0 ? '#a61e4d' : '#495057';
      ctx.fillRect(sx0, sy0, sw, 14);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(statusText, sx, sy0 + 7);
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    }

    // Main pill background (fast fillRect for large crowds)
    ctx.fillStyle = 'rgba(24, 26, 24, 0.88)';
    if (isLargeCrowd) {
      ctx.fillRect(px, py, pillW, pillH);
    } else {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(px, py, pillW, pillH, 4);
      ctx.fill();
      ctx.stroke();
    }

    // Gate number box
    ctx.fillStyle = r.silkColor;
    ctx.fillRect(px + 2.5, py + 2.5, gateBoxW, pillH - 5);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(gateStr, px + 2.5 + gateBoxW / 2, py + pillH / 2 + 0.5);

    // Participant name
    ctx.textAlign = 'left';
    ctx.fillText(r.name, px + gateBoxW + 7, py + pillH / 2 + 0.5);

    // Downward triangle pointer
    ctx.fillStyle = r.silkColor;
    ctx.beginPath();
    ctx.moveTo(sx - 5.5, py + pillH);
    ctx.lineTo(sx + 5.5, py + pillH);
    ctx.lineTo(sx, py + pillH + 7);
    ctx.closePath();
    ctx.fill();
  }
}

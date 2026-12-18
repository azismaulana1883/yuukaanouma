import * as THREE from 'three';
import {
  generateRandomInnateProfile,
  pickAnyUnusedSkillFromLoadout,
  pickRandomSkillFromLoadout
} from '../data/umaSkills.js';
import { pickUniqueAnimePresets } from './animeSpriteGenerator.js';

const RANK_MULT = { S: 1.04, A: 1.015, B: 0.99, C: 0.96 };
const ENABLE_TIMER_PACER = true;
const LUT_SIZE = 256;

// Reusable scratch objects to eliminate per-frame GC allocations
const _up = new THREE.Vector3(0, 1, 0);
const _zero = new THREE.Vector3(0, 0, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);
const _centerPos = new THREE.Vector3();
const _tan = new THREE.Vector3();
const _right = new THREE.Vector3();
const _negTan = new THREE.Vector3();
const _lookMat = new THREE.Matrix4();
const _targetQuat = new THREE.Quaternion();
const _bankQuat = new THREE.Quaternion();

/**
 * Builds a closed centripetal CatmullRomCurve3 from arena control points
 * and precomputes a 256-entry Lookup Table (LUT) for O(1) per-frame sampling.
 */
export function buildTrackCurve(arena) {
  const vectors = arena.controlPoints.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const curve = new THREE.CatmullRomCurve3(vectors, true, 'centripetal', 0.5);

  const lut = new Array(LUT_SIZE);
  const eps = 0.008;
  for (let i = 0; i < LUT_SIZE; i++) {
    const t = i / LUT_SIZE;
    const pos = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, _up).normalize();
    const tanPrev = curve.getTangentAt((t - eps + 1) % 1);
    const tanNext = curve.getTangentAt((t + eps) % 1);
    const curvature = tanPrev.z * tanNext.x - tanPrev.x * tanNext.z;
    lut[i] = { pos, tan, right, curvature };
  }
  curve._lut = lut;
  return curve;
}

/**
 * Estimates signed horizontal curvature at normalized parameter t (0..1) using LUT O(1)
 */
export function sampleTrackCurvature(curve, t) {
  if (curve._lut) {
    const idx = Math.floor(((t % 1) + 1) % 1 * LUT_SIZE) % LUT_SIZE;
    return curve._lut[idx].curvature;
  }
  const eps = 0.008;
  const tPrev = (t - eps + 1) % 1;
  const tNext = (t + eps) % 1;
  const tanPrev = curve.getTangentAt(tPrev);
  const tanNext = curve.getTangentAt(tNext);
  return tanPrev.z * tanNext.x - tanPrev.x * tanNext.z;
}

/**
 * Creates initial racer states calibrated to the user's target race duration,
 * factoring in arena surface, race distance, weather, and each horse's random innate profile.
 */
export function createRacersState(participants, arena, targetDurationSec, distance, weather) {
  const total = participants.length;
  const usableWidth = arena.trackWidth - 2.6;
  const baseProgressRate = 1.0 / Math.max(8, targetDurationSec);
  const uniqueAnimePresets = pickUniqueAnimePresets(total);

  return participants.map((p, index) => {
    const laneNorm = total === 1 ? 0 : (index / (total - 1)) * 2 - 1;
    const baseLaneOffset = laneNorm * (usableWidth * 0.45);
    const startProgress = 0;
    const innate = p.innateProfile || generateRandomInnateProfile();

    // Compute innate aptitude + green passive bonuses for this race's surface, weather & distance
    const surfaceRank = arena.surface === 'Dirt' ? innate.dirtRank : innate.turfRank;
    let innateSpeedMult = RANK_MULT[surfaceRank] || 1.0;
    if (distance && innate.distancePref === distance.id) {
      innateSpeedMult *= 1.03;
    }

    let innateStaminaMult = 1.0;
    const activeGreens = [];
    if (innate.greenSkills) {
      innate.greenSkills.forEach((gs) => {
        if (gs.match(arena, weather || { id: 'sunny' }, distance || { id: 'medium' })) {
          innateSpeedMult *= gs.speedBonus;
          innateStaminaMult *= gs.staminaBonus;
          activeGreens.push(gs.name);
        }
      });
    }

    return {
      id: p.id,
      name: p.name,
      gate: index + 1,
      coat: p.coat,
      silkColor: p.silkColor,
      spritePreset: uniqueAnimePresets[index],
      innateProfile: innate,
      activeGreens,
      innateSpeedMult,
      innateStaminaMult,
      progress: startProgress,
      speed: baseProgressRate * (0.97 + Math.random() * 0.06),
      baseProgressRate,
      targetSpeedFactor: (0.98 + Math.random() * 0.04) * innateSpeedMult,
      // Equal starting stamina for all horses for fair competition
      stamina: 1.0,
      isFatigued: false,
      debuffTimer: 0,
      debuffSpeedMult: 1.0,
      laneOffset: baseLaneOffset,
      targetLaneOffset: baseLaneOffset,
      activeSkill: null,
      skillTimer: 0,
      usedSkillIds: new Set(),
      triggeredSkillLog: [],
      nextSkillCheckAt: 0.4 + Math.random() * 1.4,
      finished: false,
      finishTime: null,
      rank: index + 1,
      paceSeed: Math.random() * Math.PI * 2,
      worldPos: new THREE.Vector3(),
      headingQuat: new THREE.Quaternion(),
      bankAngle: 0
    };
  });
}

/**
 * Advances all racers by dt seconds, triggering random Uma Musume skills
 * based on race phase (start, early, corner, mid, final) and computing 3D positions.
 */
export function stepRaceSimulation(
  racers,
  curve,
  arena,
  elapsed,
  dt,
  onSkillTrigger,
  distance,
  weather
) {
  const distStamina = distance ? distance.staminaDrainMult : 1.0;
  const distSpeed = distance ? distance.speedBaseMult : 1.0;
  const weatherStamina = weather ? weather.staminaDrainMult : 1.0;
  const weatherSpeed = weather ? weather.speedMult : 1.0;
  const targetFinishers = [];

  // Dynamic Pack Pacer: keeps 1st place finishing accurately around targetDurationSec
  let paceScale = 1.0;
  let isFinal10s = false;
  if (racers.length > 0) {
    let leader = racers[0];
    for (let i = 1; i < racers.length; i++) {
      if (racers[i].progress > leader.progress) leader = racers[i];
    }
    const targetDuration = 1.0 / (leader.baseProgressRate || 1 / 30);
    const remainingTime = Math.max(0.25, targetDuration - elapsed);
    isFinal10s = remainingTime <= 10.0;

    if (ENABLE_TIMER_PACER) {
      if (racers._packPaceScale == null || elapsed < 0.05) {
        racers._packPaceScale = 1.0;
      }
      const remainingDist = Math.max(0, arena.totalProgress - leader.progress);
      const idealLeaderRate = remainingDist / remainingTime;
      const currentRate = Math.max(1e-5, leader.speed || leader.baseProgressRate);
      const targetScale = THREE.MathUtils.clamp(idealLeaderRate / currentRate, 0.72, 1.32);
      racers._packPaceScale += (targetScale - racers._packPaceScale) * Math.min(1, dt * 2.2);
      paceScale = racers._packPaceScale;
    }
  }

  for (let i = 0; i < racers.length; i++) {
    const r = racers[i];
    if (r.finished) {
      targetFinishers.push(r);
      continue;
    }

    const t = (arena.startT + r.progress) % 1;
    const curvature = sampleTrackCurvature(curve, t);
    const isCorner = Math.abs(curvature) > 0.045;

    // Determine race phase
    let phase = 'mid';
    if (elapsed < 1.8) phase = 'start';
    else if (r.progress < 0.22) phase = 'early';
    else if (r.progress > 0.72) phase = 'final';
    else if (isCorner) phase = 'corner';

    // Update active skill & debuff timers
    if (r.skillTimer > 0) {
      r.skillTimer -= dt;
      if (r.skillTimer <= 0) {
        r.activeSkill = null;
        r.skillTimer = 0;
      }
    }
    if (r.debuffTimer > 0) {
      r.debuffTimer -= dt;
      if (r.debuffTimer <= 0) {
        r.debuffTimer = 0;
        r.debuffSpeedMult = 1.0;
      }
    }

    // Random skill activation check (forced rapid All-Out dump in final 10 seconds!)
    r.nextSkillCheckAt -= dt;
    if (isFinal10s && r.nextSkillCheckAt > 0.25) {
      r.nextSkillCheckAt = 0.25;
    }
    if (r.nextSkillCheckAt <= 0 && !r.activeSkill) {
      r.nextSkillCheckAt = isFinal10s ? 0.25 : 1.4 + Math.random() * 2.0;
      const triggerChance = isFinal10s ? 1.0 : phase === 'final' ? 0.52 : phase === 'start' ? 0.42 : 0.36;
      if (Math.random() < triggerChance) {
        const loadout = r.innateProfile?.activeLoadout;
        const skill = isFinal10s
          ? pickAnyUnusedSkillFromLoadout(loadout, r.usedSkillIds)
          : pickRandomSkillFromLoadout(loadout, phase, r.usedSkillIds);
        if (skill) {
          r.activeSkill = skill;
          r.skillTimer = skill.duration;
          r.usedSkillIds.add(skill.id);
          r.triggeredSkillLog.push({
            skillName: skill.name,
            jpName: skill.jpName,
            colorType: skill.colorType,
            tier: skill.tier,
            time: elapsed
          });

          // Fair stamina cost / recovery
          if (skill.staminaCost > 0) {
            r.stamina = Math.max(0.15, r.stamina - skill.staminaCost);
          }
          if (skill.staminaRestore > 0) {
            r.stamina = Math.min(1.0, r.stamina + skill.staminaRestore);
          }

          // Red Skill: apply debuff to rival horses
          if (skill.colorType === 'red') {
            const rivals = racers.filter((other) => {
              if (other.id === r.id || other.finished) return false;
              if (skill.debuffTarget === 'ahead') {
                return other.progress > r.progress && other.progress - r.progress < 0.25;
              }
              return Math.abs(other.progress - r.progress) < 0.16;
            });
            rivals.slice(0, 4).forEach((target) => {
              target.debuffTimer = skill.debuffDuration || 2.4;
              target.debuffSpeedMult = skill.debuffSpeedMult || 0.87;
              target.stamina = Math.max(0.15, target.stamina - (skill.debuffStaminaDrain || 0.12));
            });
          }

          if (onSkillTrigger) {
            onSkillTrigger(r, skill);
          }
        }
      }
    }

    // Dynamic pace wave + stamina effect
    const paceWave =
      1.0 +
      0.06 * Math.sin(elapsed * 1.4 + r.paceSeed) +
      0.04 * Math.cos(elapsed * 0.7 + r.paceSeed * 1.7);

    // Uphill slope on Nakayama around progress 0.80..0.95 drains slightly more stamina
    const uphillPenalty =
      arena.id === 'nakayama' && r.progress > 0.8 && r.progress < 0.96 ? 0.93 : 1.0;

    const allOutBurnMult = isFinal10s && r.stamina >= 0.35 ? 1.6 : 1.0;
    const drainRate =
      (0.015 * distStamina * weatherStamina * allOutBurnMult * (r.innateStaminaMult || 1.0)) /
      Math.max(0.5, 1 / (r.baseProgressRate * 30));
    r.stamina = Math.max(0.15, r.stamina - dt * drainRate);
    r.isFatigued = r.stamina < 0.35;
    const staminaFactor = r.isFatigued ? 0.84 : isFinal10s ? 1.06 : 1.0;

    const skillSpeedMult = r.activeSkill ? r.activeSkill.speedMult : 1.0;
    const skillAccelMult = r.activeSkill ? r.activeSkill.accelMult : 1.0;
    const debuffMult = r.debuffTimer > 0 ? r.debuffSpeedMult : 1.0;

    const desiredSpeed =
      r.baseProgressRate *
      r.targetSpeedFactor *
      distSpeed *
      weatherSpeed *
      paceWave *
      staminaFactor *
      uphillPenalty *
      skillSpeedMult *
      debuffMult *
      paceScale;

    const accelRate = 2.6 * skillAccelMult;
    r.speed += (desiredSpeed - r.speed) * Math.min(1, dt * accelRate);

    // Smooth lane shifting when overtaking or entering final straight
    if (Math.random() < dt * 0.45) {
      const halfTrack = (arena.trackWidth - 2.8) * 0.45;
      r.targetLaneOffset = Math.max(
        -halfTrack,
        Math.min(halfTrack, r.laneOffset + (Math.random() - 0.5) * 3.2)
      );
    }
    r.laneOffset += (r.targetLaneOffset - r.laneOffset) * Math.min(1, dt * 1.8);

    // Advance progress
    r.progress += r.speed * dt;
    if (r.progress >= arena.totalProgress) {
      r.progress = arena.totalProgress;
      r.finished = true;
      r.finishTime = elapsed;
    }

    updateHorseTransform(r, curve, arena, dt);
  }

  // Compute live rankings (finished first by finishTime, then by progress descending)
  const sorted = [...racers].sort((a, b) => {
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.progress - a.progress;
  });

  sorted.forEach((r, idx) => {
    r.rank = idx + 1;
  });

  return sorted;
}

export function updateHorseTransform(r, curve, arena, dt) {
  const t = (arena.startT + r.progress) % 1;
  let curvature = 0;

  if (curve._lut) {
    const fIdx = t * LUT_SIZE;
    const i0 = Math.floor(fIdx) % LUT_SIZE;
    const i1 = (i0 + 1) % LUT_SIZE;
    const alpha = fIdx - Math.floor(fIdx);
    const a = curve._lut[i0];
    const b = curve._lut[i1];

    _centerPos.lerpVectors(a.pos, b.pos, alpha);
    _tan.lerpVectors(a.tan, b.tan, alpha).normalize();
    _right.lerpVectors(a.right, b.right, alpha).normalize();
    curvature = a.curvature + (b.curvature - a.curvature) * alpha;
  } else {
    _centerPos.copy(curve.getPointAt(t));
    _tan.copy(curve.getTangentAt(t)).normalize();
    _right.crossVectors(_tan, _up).normalize();
    curvature = sampleTrackCurvature(curve, t);
  }

  r.worldPos.copy(_centerPos).addScaledVector(_right, r.laneOffset);

  _negTan.set(-_tan.x, -_tan.y, -_tan.z);
  _lookMat.lookAt(_zero, _negTan, _up);
  _targetQuat.setFromRotationMatrix(_lookMat);

  const targetBank = THREE.MathUtils.clamp(curvature * 2.2, -0.22, 0.22);
  r.bankAngle += (targetBank - r.bankAngle) * Math.min(1, dt * 6);

  _bankQuat.setFromAxisAngle(_zAxis, r.bankAngle);
  _targetQuat.multiply(_bankQuat);

  if (dt > 0) {
    r.headingQuat.slerp(_targetQuat, Math.min(1, dt * 10));
  } else {
    r.headingQuat.copy(_targetQuat);
  }
}

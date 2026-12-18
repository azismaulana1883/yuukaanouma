import React, { memo, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ANIME_CHAR_PRESETS, getCachedAnimeSpriteTextures } from '../engine/animeSpriteGenerator.js';

const SHARED_ANIME_RING_GEO = new THREE.RingGeometry(0.62, 0.84, 20);
const _forward = new THREE.Vector3();
const _camRight = new THREE.Vector3();

const AnimeRunner3D = memo(function AnimeRunner3D({ racer, raceStatus }) {
  const groupRef = useRef();
  const spriteRef = useRef();
  const auraRef = useRef();
  const frameAccum = useRef((racer.gate * 0.15) % 1);
  const prevFrameIdx = useRef(-1);
  const { camera } = useThree();

  const preset =
    racer.spritePreset || ANIME_CHAR_PRESETS[(racer.gate - 1) % ANIME_CHAR_PRESETS.length];
  const textures = useMemo(() => getCachedAnimeSpriteTextures(preset), [preset]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    groupRef.current.position.copy(racer.worldPos);

    if (spriteRef.current) {
      if (raceStatus === 'racing' && !racer.finished) {
        const speedRatio = racer.speed / (racer.baseProgressRate || 0.03);
        frameAccum.current += delta * THREE.MathUtils.clamp(speedRatio * 10, 6, 16);
      } else {
        frameAccum.current = 0;
      }

      const frameIdx = Math.floor(frameAccum.current) % 4;
      if (frameIdx !== prevFrameIdx.current) {
        prevFrameIdx.current = frameIdx;
        spriteRef.current.material.map = textures[frameIdx];
      }

      _forward.set(0, 0, 1).applyQuaternion(racer.headingQuat);
      _camRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const flipX = _forward.dot(_camRight) >= 0 ? 1 : -1;

      spriteRef.current.scale.set(flipX * 3.1, 3.1, 1);

      const tilt = racer.activeSkill ? -0.14 : -0.06;
      spriteRef.current.material.rotation = flipX * tilt;
    }

    if (auraRef.current && racer.activeSkill) {
      const pulse = 1 + 0.08 * Math.sin(performance.now() * 0.014);
      auraRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group ref={groupRef}>
      {racer.activeSkill && (
        <mesh
          ref={auraRef}
          geometry={SHARED_ANIME_RING_GEO}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.22, 0]}
        >
          <meshBasicMaterial
            color={racer.activeSkill.auraColor}
            transparent
            opacity={0.88}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <sprite ref={spriteRef} position={[0, 1.55, 0]} scale={[3.1, 3.1, 1]}>
        <spriteMaterial map={textures[0]} transparent alphaTest={0.05} />
      </sprite>
    </group>
  );
});

export default AnimeRunner3D;

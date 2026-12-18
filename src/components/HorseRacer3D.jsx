import React, { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

useGLTF.preload('/models/Horse.glb');

// Shared coat materials & ring/shadow geometries for 100-racer 60 FPS performance
const COAT_MAT_CACHE = new Map();
function getSharedCoatMaterial(hexColor) {
  if (!COAT_MAT_CACHE.has(hexColor)) {
    COAT_MAT_CACHE.set(
      hexColor,
      new THREE.MeshLambertMaterial({ color: new THREE.Color(hexColor) })
    );
  }
  return COAT_MAT_CACHE.get(hexColor);
}

const SHARED_RING_GEO = new THREE.RingGeometry(0.62, 0.84, 20);

const HorseRacer3D = memo(function HorseRacer3D({ racer, raceStatus, useLightShadow = false }) {
  const groupRef = useRef();
  const auraRef = useRef();
  const lodAccum = useRef(0);
  const frameTick = useRef(racer.gate % 2);
  const { scene, animations } = useGLTF('/models/Horse.glb');

  // Clone Horse.glb per participant with shared coat material & normalized scale
  const { clonedScene, mixer, action } = useMemo(() => {
    const clone = scene.clone(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const normScale = 2.4 / maxDim;
    clone.scale.setScalar(normScale);

    const sharedMat = getSharedCoatMaterial(racer.coat.body);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = !useLightShadow;
        child.receiveShadow = false;
        child.material = sharedMat;
      }
    });

    const animMixer = new THREE.AnimationMixer(clone);
    let runAction = null;
    if (animations && animations.length > 0) {
      runAction = animMixer.clipAction(animations[0]);
      runAction.play();
      runAction.time = (racer.gate * 0.23) % (animations[0].duration || 1);
    }

    return { clonedScene: clone, mixer: animMixer, action: runAction };
  }, [scene, animations, racer.coat.body, racer.gate, useLightShadow]);

  useEffect(() => {
    return () => {
      mixer.stopAllAction();
    };
  }, [mixer]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    groupRef.current.position.copy(racer.worldPos);
    groupRef.current.quaternion.copy(racer.headingQuat);

    if (action) {
      if (raceStatus === 'racing' && !racer.finished) {
        const speedRatio = racer.speed / (racer.baseProgressRate || 0.03);
        const targetScale = THREE.MathUtils.clamp(speedRatio * 1.35, 0.9, 2.2);
        action.timeScale += (targetScale - action.timeScale) * Math.min(1, delta * 8);
      } else if (raceStatus === 'finished' || racer.finished) {
        action.timeScale += (0.25 - action.timeScale) * Math.min(1, delta * 4);
      } else {
        action.timeScale = 0;
      }
    }

    if (useLightShadow && racer.rank > 25) {
      lodAccum.current += delta;
      frameTick.current = (frameTick.current + 1) % 2;
      if (frameTick.current === 0) {
        mixer.update(lodAccum.current);
        lodAccum.current = 0;
      }
    } else {
      mixer.update(delta);
    }

    if (auraRef.current && racer.activeSkill) {
      const pulse = 1 + 0.08 * Math.sin(performance.now() * 0.012);
      auraRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />

      {racer.activeSkill && (
        <mesh
          ref={auraRef}
          geometry={SHARED_RING_GEO}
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
    </group>
  );
});

export default HorseRacer3D;

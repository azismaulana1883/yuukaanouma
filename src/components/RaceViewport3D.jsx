import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import TrackEnvironment from './TrackEnvironment.jsx';
import HorseRacer3D from './HorseRacer3D.jsx';
import AnimeRunner3D from './AnimeRunner3D.jsx';
import { drawNameplates2D } from './NameplateCanvas2D.jsx';
import { stepRaceSimulation } from '../engine/raceSimulation.js';
import { audioManager } from '../engine/audioManager.js';

const WEATHER_VERT = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uSway;
  uniform float uSize;
  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y - uTime * uSpeed, 48.0);
    pos.x += sin(uTime * 1.4 + position.z * 0.25) * uSway;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (160.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const WEATHER_FRAG = `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;

function WeatherParticles({ type }) {
  const matRef = useRef();
  const count = 260;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 180;
      arr[i * 3 + 1] = Math.random() * 48;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    return arr;
  }, [type]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: type === 'rain' ? 38.0 : 7.5 },
      uSway: { value: type === 'rain' ? 0.0 : 1.4 },
      uSize: { value: type === 'rain' ? 2.2 : 3.4 },
      uColor: { value: new THREE.Color(type === 'rain' ? '#a5d8ff' : '#ffffff') },
      uOpacity: { value: type === 'rain' ? 0.6 : 0.85 }
    }),
    [type]
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  if (!type) return null;

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={WEATHER_VERT}
        fragmentShader={WEATHER_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

const _shadowMat = new THREE.Matrix4();
const _shadowQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
const _shadowScale = new THREE.Vector3(1, 1, 1);
const _shadowPos = new THREE.Vector3();

function InstancedShadows({ racersRef }) {
  const meshRef = useRef();
  const maxCount = 200;

  useFrame(() => {
    const mesh = meshRef.current;
    const racers = racersRef.current;
    if (!mesh || !racers) return;

    const count = Math.min(racers.length, maxCount);
    mesh.count = count;
    for (let i = 0; i < count; i++) {
      const r = racers[i];
      _shadowPos.set(r.worldPos.x, r.worldPos.y + 0.08, r.worldPos.z);
      _shadowMat.compose(_shadowPos, _shadowQuat, _shadowScale);
      mesh.setMatrixAt(i, _shadowMat);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, maxCount]} frustumCulled={false}>
      <circleGeometry args={[0.7, 12]} />
      <meshBasicMaterial color="#0b1f13" transparent opacity={0.3} depthWrite={false} />
    </instancedMesh>
  );
}

function RaceSceneController({
  arena,
  curve,
  racersRef,
  raceStatus,
  cameraMode,
  runnerMode = 'horse',
  distance,
  weather,
  elapsedRef,
  nameplateCanvasRef,
  onSkillTrigger,
  onTelemetryTick,
  onFpsUpdate,
  onRaceFinish
}) {
  const { camera } = useThree();
  const camPosSmooth = useRef(new THREE.Vector3(0, 58, 30));
  const camTargetSmooth = useRef(new THREE.Vector3(0, 0, 0));
  const telemetryAccum = useRef(0);
  const fpsFrames = useRef(0);
  const fpsAccum = useRef(0);
  const finishTriggered = useRef(false);

  // Reusable scratch vectors for camera tracking
  const _packCenter = useMemo(() => new THREE.Vector3(), []);
  const _focusPoint = useMemo(() => new THREE.Vector3(), []);
  const _desiredPos = useMemo(() => new THREE.Vector3(), []);
  const _desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const _radial = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    // Measure live FPS
    fpsFrames.current += 1;
    fpsAccum.current += rawDelta;
    if (fpsAccum.current >= 0.5) {
      if (onFpsUpdate) {
        onFpsUpdate(Math.round(fpsFrames.current / fpsAccum.current));
      }
      fpsFrames.current = 0;
      fpsAccum.current = 0;
    }

    const racers = racersRef.current;
    if (!racers || racers.length === 0) {
      drawNameplates2D(nameplateCanvasRef?.current, [], camera, runnerMode, raceStatus);
      return;
    }

    if (raceStatus === 'racing') {
      elapsedRef.current += dt;
      const sorted = stepRaceSimulation(
        racers,
        curve,
        arena,
        elapsedRef.current,
        dt,
        onSkillTrigger,
        distance,
        weather
      );

      // Trigger Final 100m tension audio when leader crosses 85% progress
      if (sorted[0] && sorted[0].progress >= 0.85 && !sorted[0].finished) {
        audioManager.startFinalStretchTension();
      }

      // Finish immediately once 1st place crosses the finish line
      const hasWinner = racers.some((r) => r.finished);
      if (hasWinner && !finishTriggered.current) {
        finishTriggered.current = true;
        audioManager.stopFinalStretchTension();
        onRaceFinish(sorted);
      }

      telemetryAccum.current += dt;
      if (telemetryAccum.current >= 0.2) {
        telemetryAccum.current = 0;
        onTelemetryTick(elapsedRef.current, sorted.slice(0, 10));
      }
    } else {
      finishTriggered.current = false;
    }

    // Compute pack focus point (weighted toward the leader)
    let leader = racers[0];
    _packCenter.set(0, 0, 0);
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      _packCenter.add(r.worldPos);
      if (r.rank === 1) leader = r;
    }
    _packCenter.divideScalar(racers.length);
    _focusPoint.lerpVectors(_packCenter, leader.worldPos, 0.6);

    // Compute camera target & position based on user-selected Camera Mode
    _desiredTarget.copy(_focusPoint);

    if (cameraMode === 'top') {
      _desiredPos.set(_focusPoint.x, _focusPoint.y + 62, _focusPoint.z + 20);
    } else if (cameraMode === 'side') {
      _radial.set(_focusPoint.x, 0, _focusPoint.z);
      if (_radial.lengthSq() < 1) _radial.set(0, 0, 1);
      _radial.normalize();
      _desiredPos.copy(_focusPoint).addScaledVector(_radial, 34);
      _desiredPos.y += 12.5;
    } else {
      const t = (arena.startT + leader.progress) % 1;
      const tan = curve.getTangentAt(t).normalize();
      _desiredPos.copy(leader.worldPos).addScaledVector(tan, -16);
      _desiredPos.y += 9.5;
    }

    camPosSmooth.current.lerp(_desiredPos, Math.min(1, dt * 4.5));
    camTargetSmooth.current.lerp(_desiredTarget, Math.min(1, dt * 6));

    if (cameraMode !== 'free') {
      camera.position.copy(camPosSmooth.current);
      camera.lookAt(camTargetSmooth.current);
    }

    drawNameplates2D(
      nameplateCanvasRef?.current,
      racers,
      camera,
      runnerMode,
      raceStatus
    );
  });

  const skyColor = !arena.isNight && weather?.skyTint ? weather.skyTint : arena.skyColor;
  const fogColor = !arena.isNight && weather?.skyTint ? weather.skyTint : arena.fogColor;

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[fogColor, 120, 320]} />

      <ambientLight intensity={arena.ambientIntensity} />
      <directionalLight
        position={[60, 90, 45]}
        intensity={arena.sunIntensity}
        castShadow={racersRef.current.length <= 25}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-110}
        shadow-camera-right={110}
        shadow-camera-top={110}
        shadow-camera-bottom={-110}
      />
      {arena.isNight && (
        <pointLight position={[0, 35, 0]} intensity={1.8} distance={220} color="#fff0c2" />
      )}

      <WeatherParticles type={weather?.particleType} />

      <TrackEnvironment arena={arena} curve={curve} />

      <InstancedShadows racersRef={racersRef} />

      {racersRef.current.map((racer) =>
        runnerMode === 'anime' ? (
          <AnimeRunner3D key={racer.id} racer={racer} raceStatus={raceStatus} />
        ) : (
          <HorseRacer3D
            key={racer.id}
            racer={racer}
            raceStatus={raceStatus}
            useLightShadow={racersRef.current.length > 20}
          />
        )
      )}

      {cameraMode === 'free' && <OrbitControls makeDefault maxPolarAngle={Math.PI / 2 - 0.05} />}
    </>
  );
}

export default function RaceViewport3D(props) {
  const { arena } = props;
  const nameplateCanvasRef = useRef(null);
  const isLargeCrowd = (props.racersRef?.current?.length || 0) > 25;
  const initialCam = useMemo(
    () => (props.cameraMode === 'top' ? [0, 62, 24] : [0, 18, 82]),
    [arena.id]
  );

  return (
    <div className="viewport-stage">
      <Canvas
        shadows={!isLargeCrowd}
        dpr={isLargeCrowd ? 0.9 : 1.15}
        gl={{ powerPreference: 'high-performance', antialias: !isLargeCrowd }}
        camera={{ position: initialCam, fov: 46, near: 0.5, far: 500 }}
      >
        <RaceSceneController {...props} nameplateCanvasRef={nameplateCanvasRef} />
      </Canvas>
      <canvas
        ref={nameplateCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 5
        }}
      />
    </div>
  );
}

import React, { memo, useMemo } from 'react';
import * as THREE from 'three';

function createTrackRibbonGeometry(curve, width, segments = 140) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t % 1);
    const tangent = curve.getTangentAt(t % 1).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const leftPt = pt.clone().addScaledVector(right, -width / 2);
    const rightPt = pt.clone().addScaledVector(right, width / 2);

    positions.push(leftPt.x, leftPt.y + 0.04, leftPt.z);
    positions.push(rightPt.x, rightPt.y + 0.04, rightPt.z);

    uvs.push(0, t * 24);
    uvs.push(1, t * 24);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createRailCurve(curve, offset, yOffset = 0.75, segments = 160) {
  const pts = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    pts.push(pt.clone().addScaledVector(right, offset).add(new THREE.Vector3(0, yOffset, 0)));
  }
  return new THREE.CatmullRomCurve3(pts, true);
}

export default memo(function TrackEnvironment({ arena, curve }) {
  const { trackGeo, innerRailGeo, outerRailGeo, innerLoopGeo, startTransform, sceneryItems, furlongPoles } = useMemo(() => {
    const ribbon = createTrackRibbonGeometry(curve, arena.trackWidth, 140);
    const innerCurve = createRailCurve(curve, -arena.trackWidth / 2 - 0.35, 0.72, 80);
    const outerCurve = createRailCurve(curve, arena.trackWidth / 2 + 0.35, 0.72, 80);

    const innerRail = new THREE.TubeGeometry(innerCurve, 80, 0.12, 5, true);
    const outerRail = new THREE.TubeGeometry(outerCurve, 80, 0.12, 5, true);

    // Inner training woodchip/dirt loop strictly inside the infield
    const loopPts = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      loopPts.push(new THREE.Vector3(Math.cos(a) * 34, 0.03, Math.sin(a) * 15));
    }
    const innerLoopCurve = new THREE.CatmullRomCurve3(loopPts, true);
    const innerLoop = new THREE.TubeGeometry(innerLoopCurve, 48, 1.1, 4, true);

    const startPt = curve.getPointAt(arena.startT);
    const startTan = curve.getTangentAt(arena.startT).normalize();
    const angle = Math.atan2(startTan.x, startTan.z);

    // Generate trees / floodlight towers strictly on the OUTER perimeter so infield & camera stay clear
    const items = [];
    const count = arena.isNight ? 12 : 18;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, new THREE.Vector3(0, 1, 0)).normalize();
      const outwardSign = arena.directionSign >= 0 ? 1 : -1;
      const dist = arena.trackWidth / 2 + 12 + (i % 3) * 4;
      const pos = pt.clone().addScaledVector(right, outwardSign * dist);
      // Skip placing trees right in front of the main grandstand straight
      if (pos.z > 46 && Math.abs(pos.x) < 42) continue;
      items.push({ pos: [pos.x, pos.y, pos.z], id: i });
    }

    // Furlong distance poles (4 poles around the course)
    const poles = [0.2, 0.45, 0.7, 0.85].map((tVal, idx) => {
      const pt = curve.getPointAt(tVal);
      const tan = curve.getTangentAt(tVal).normalize();
      const right = new THREE.Vector3().crossVectors(tan, new THREE.Vector3(0, 1, 0)).normalize();
      const pos = pt.clone().addScaledVector(right, -arena.trackWidth / 2 - 1.2);
      return { pos: [pos.x, pos.y, pos.z], id: idx };
    });

    return {
      trackGeo: ribbon,
      innerRailGeo: innerRail,
      outerRailGeo: outerRail,
      innerLoopGeo: innerLoop,
      startTransform: {
        position: [startPt.x, startPt.y, startPt.z],
        rotationY: angle
      },
      sceneryItems: items,
      furlongPoles: poles
    };
  }, [arena, curve]);

  return (
    <group>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshLambertMaterial color={arena.outerGrassColor} />
      </mesh>

      {/* Infield oval */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[58, 40]} />
        <meshLambertMaterial color={arena.infieldColor} />
      </mesh>

      {/* Infield Inner Training Loop */}
      <mesh geometry={innerLoopGeo} scale={[1, 0.25, 1]}>
        <meshLambertMaterial color="#a68055" />
      </mesh>

      {/* Infield Scenic Pond / Lake */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8, 0.03, 0]}>
        <circleGeometry args={[9, 24]} />
        <meshLambertMaterial color={arena.isNight ? '#1c3b57' : '#2e86ab'} />
      </mesh>

      {/* Main Racecourse Surface */}
      <mesh geometry={trackGeo} receiveShadow>
        <meshLambertMaterial color={arena.surfaceColor} />
      </mesh>

      {/* Inner & Outer Rails */}
      <mesh geometry={innerRailGeo}>
        <meshLambertMaterial color={arena.railColor} />
      </mesh>
      <mesh geometry={outerRailGeo}>
        <meshLambertMaterial color={arena.railColor} />
      </mesh>

      {/* Finish / Start Line & Gate Arch */}
      <group position={startTransform.position} rotation={[0, startTransform.rotationY, 0]}>
        {/* Checkered / White Finish Strip */}
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[arena.trackWidth, 1.4]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 0.08, 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[arena.trackWidth, 0.35]} />
          <meshBasicMaterial color="#d9381e" />
        </mesh>

        {/* Left & Right Finish Pillars */}
        <mesh position={[-arena.trackWidth / 2 - 0.6, 3.2, 0]}>
          <boxGeometry args={[0.7, 6.4, 0.7]} />
          <meshLambertMaterial color="#0f5132" />
        </mesh>
        <mesh position={[arena.trackWidth / 2 + 0.6, 3.2, 0]}>
          <boxGeometry args={[0.7, 6.4, 0.7]} />
          <meshLambertMaterial color="#0f5132" />
        </mesh>
        {/* Overhead Banner */}
        <mesh position={[0, 6.2, 0]}>
          <boxGeometry args={[arena.trackWidth + 2, 1.2, 0.6]} />
          <meshLambertMaterial color="#c89b3c" />
        </mesh>
      </group>

      {/* Furlong Distance Poles */}
      {furlongPoles.map((pole) => (
        <group key={pole.id} position={pole.pos}>
          <mesh position={[0, 1.5, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 3.0, 6]} />
            <meshLambertMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 2.9, 0]}>
            <boxGeometry args={[0.7, 0.7, 0.25]} />
            <meshLambertMaterial color={pole.id === 3 ? '#d9381e' : '#0f5132'} />
          </mesh>
        </group>
      ))}

      {/* Tiered Grandstand set back cleanly behind the Side Broadcast Camera */}
      <group position={[0, 0, 82]}>
        <mesh position={[0, 2.2, -2]}>
          <boxGeometry args={[72, 4.4, 9]} />
          <meshLambertMaterial color={arena.isNight ? '#2b3648' : '#dcd6c8'} />
        </mesh>
        <mesh position={[0, 5.5, 1]}>
          <boxGeometry args={[70, 4.8, 9]} />
          <meshLambertMaterial color={arena.isNight ? '#242d3d' : '#e6e1d5'} />
        </mesh>
        <mesh position={[0, 8.8, -1]}>
          <boxGeometry args={[74, 1.1, 14]} />
          <meshLambertMaterial color="#0f5132" />
        </mesh>
      </group>

      {/* Turf Vision Jumbotron on the Backstretch */}
      <group position={[0, 0, -56]}>
        <mesh position={[-8, 5, 0]}>
          <boxGeometry args={[1.2, 10, 1.2]} />
          <meshLambertMaterial color="#495057" />
        </mesh>
        <mesh position={[8, 5, 0]}>
          <boxGeometry args={[1.2, 10, 1.2]} />
          <meshLambertMaterial color="#495057" />
        </mesh>
        <mesh position={[0, 11, 0]}>
          <boxGeometry args={[24, 9, 1.4]} />
          <meshLambertMaterial color="#181a18" />
        </mesh>
        <mesh position={[0, 11, 0.8]}>
          <planeGeometry args={[21.5, 7.2]} />
          <meshBasicMaterial color={arena.isNight ? '#2d6a4f' : '#1b4332'} />
        </mesh>
      </group>

      {/* Scenery: Trees (Tokyo/Nakayama) or Floodlight Towers (Oi Night) */}
      {sceneryItems.map((item) =>
        arena.isNight ? (
          <group key={item.id} position={item.pos}>
            <mesh position={[0, 7, 0]}>
              <cylinderGeometry args={[0.28, 0.42, 14, 6]} />
              <meshLambertMaterial color="#495057" />
            </mesh>
            <mesh position={[0, 14.2, 0]}>
              <boxGeometry args={[2.8, 1.1, 0.8]} />
              <meshBasicMaterial color="#ffe066" />
            </mesh>
          </group>
        ) : (
          <group key={item.id} position={item.pos}>
            <mesh position={[0, 1.8, 0]}>
              <cylinderGeometry args={[0.3, 0.45, 3.6, 5]} />
              <meshLambertMaterial color="#5c4033" />
            </mesh>
            <mesh position={[0, 4.4, 0]}>
              <dodecahedronGeometry args={[2.3, 0]} />
              <meshLambertMaterial
                color={
                  arena.id === 'tokyo'
                    ? item.id % 3 === 0
                      ? '#f4b6c2' // Sakura trees at Tokyo!
                      : '#2f7a44'
                    : item.id % 2 === 0
                      ? '#d97724' // Autumn foliage at Nakayama
                      : '#2d6a3e'
                }
              />
            </mesh>
          </group>
        )
      )}
    </group>
  );
});

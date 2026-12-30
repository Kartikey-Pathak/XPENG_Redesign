"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CHASSIS_PROFILES = {
  fastback: {
    length: 4.88,
    width: 1.9,
    wheelBase: 1.48,
    wheelRadius: 0.36,
    points: [
      [-2.35, 0.2],
      [-2.42, 0.44],
      [-2.2, 0.62],
      [-1.35, 0.78],
      [-0.45, 1.24],
      [0.45, 1.26],
      [1.55, 1.0],
      [2.32, 0.8],
      [2.42, 0.52],
      [2.32, 0.22],
    ],
  },
  mpv: {
    length: 5.2,
    width: 1.98,
    wheelBase: 1.64,
    wheelRadius: 0.38,
    points: [
      [-2.52, 0.22],
      [-2.6, 0.56],
      [-2.36, 0.86],
      [-1.5, 1.24],
      [-0.68, 1.64],
      [1.62, 1.64],
      [2.46, 1.46],
      [2.56, 0.9],
      [2.48, 0.24],
    ],
  },
  "coupe-suv": {
    length: 4.75,
    width: 1.92,
    wheelBase: 1.44,
    wheelRadius: 0.39,
    points: [
      [-2.28, 0.26],
      [-2.36, 0.56],
      [-2.14, 0.82],
      [-1.25, 0.96],
      [-0.38, 1.48],
      [0.62, 1.48],
      [1.65, 1.22],
      [2.26, 0.94],
      [2.34, 0.58],
      [2.22, 0.28],
    ],
  },
  suv: {
    length: 4.9,
    width: 1.96,
    wheelBase: 1.5,
    wheelRadius: 0.41,
    points: [
      [-2.38, 0.28],
      [-2.46, 0.62],
      [-2.28, 0.94],
      [-1.34, 1.02],
      [-0.55, 1.58],
      [1.38, 1.58],
      [2.24, 1.32],
      [2.4, 0.88],
      [2.32, 0.3],
    ],
  },
};

function createExtrudedBody(points, depth) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 18,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

function AeroWheel({ position, radius, isSpinning }) {
  const wheelRef = useRef(null);

  useFrame((_, delta) => {
    if (isSpinning && wheelRef.current) {
      wheelRef.current.rotation.z += delta * 4.5;
    }
  });

  const spokes = [0, 1, 2, 3, 4];

  return (
    <group position={position}>
      <group ref={wheelRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[radius, radius, 0.26, 22]} />
          <meshStandardMaterial color="#121418" roughness={0.78} metalness={0.12} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[radius * 0.72, radius * 0.72, 0.27, 20]} />
          <meshStandardMaterial color="#232830" roughness={0.3} metalness={0.85} />
        </mesh>
        {spokes.map((idx) => (
          <mesh
            key={idx}
            rotation={[0, 0, (idx * Math.PI * 2) / spokes.length]}
            position={[0, 0, 0.12]}
          >
            <boxGeometry args={[0.045, radius * 1.34, 0.03]} />
            <meshStandardMaterial color="#d9e0ea" roughness={0.2} metalness={0.92} />
          </mesh>
        ))}
        {/* Warm Champagne Brake Caliper */}
        <mesh position={[0.08, -0.08, 0.06]}>
          <boxGeometry args={[0.12, 0.14, 0.08]} />
          <meshStandardMaterial color="#b89b5e" roughness={0.35} metalness={0.65} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.13]}>
          <cylinderGeometry args={[0.06, 0.06, 0.03, 14]} />
          <meshStandardMaterial color="#0b0c10" roughness={0.2} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

export default function XpengVehicleMesh({
  bodyType = "fastback",
  paint = { hex: "#c8cdd4", metalness: 0.88, roughness: 0.18 },
  lightsOn = true,
  isSpinning = false,
}) {
  const spec = CHASSIS_PROFILES[bodyType] || CHASSIS_PROFILES.fastback;

  const bodyGeometry = useMemo(
    () => createExtrudedBody(spec.points, spec.width - 0.28),
    [spec]
  );

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
    };
  }, [bodyGeometry]);

  const isMpv = bodyType === "mpv";
  const isSuv = bodyType === "suv" || bodyType === "coupe-suv";

  const frontX = -spec.length / 2 + 0.06;
  const rearX = spec.length / 2 - 0.06;
  const browY = isMpv ? 0.86 : isSuv ? 0.9 : 0.65;
  const rearBarY = isMpv ? 1.02 : isSuv ? 1.04 : 0.82;

  return (
    <group>
      <mesh geometry={bodyGeometry}>
        <meshPhysicalMaterial
          color={paint.hex}
          metalness={paint.metalness}
          roughness={paint.roughness}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.95}
          envMapIntensity={1.45}
        />
      </mesh>

      {/* Darkened Glasshouse */}
      <mesh position={[isMpv ? 0.18 : 0.1, isMpv ? 1.38 : isSuv ? 1.32 : 1.08, 0]}>
        <boxGeometry
          args={[
            isMpv ? 2.85 : isSuv ? 2.25 : 2.15,
            isMpv ? 0.42 : 0.34,
            spec.width * 0.78,
          ]}
        />
        <meshPhysicalMaterial
          color="#0a0d12"
          metalness={0.25}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Lower Rocker Trim */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[spec.length * 0.84, 0.1, spec.width * 0.92]} />
        <meshStandardMaterial color="#0e1015" roughness={0.55} metalness={0.35} />
      </mesh>

      {/* Front Continuous Signature DRL */}
      <mesh position={[frontX, browY, 0]}>
        <boxGeometry args={[0.06, 0.036, spec.width * 0.78]} />
        <meshStandardMaterial
          color={lightsOn ? "#fffaf0" : "#3a3f47"}
          emissive={lightsOn ? "#fff4dc" : "#000000"}
          emissiveIntensity={lightsOn ? 2.4 : 0}
          toneMapped={false}
        />
      </mesh>

      {/* Lower Matrix Headlamp Pods */}
      {[-0.64, 0.64].map((zPos) => (
        <mesh key={zPos} position={[frontX + 0.04, browY - 0.18, zPos]}>
          <boxGeometry args={[0.08, 0.07, 0.22]} />
          <meshStandardMaterial
            color={lightsOn ? "#ffffff" : "#2b3038"}
            emissive={lightsOn ? "#f5f1e6" : "#000000"}
            emissiveIntensity={lightsOn ? 1.8 : 0}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Rear Signature Lightbar */}
      <mesh position={[rearX, rearBarY, 0]}>
        <boxGeometry args={[0.06, 0.038, spec.width * 0.8]} />
        <meshStandardMaterial
          color={lightsOn ? "#ff384c" : "#44151b"}
          emissive={lightsOn ? "#ff2238" : "#000000"}
          emissiveIntensity={lightsOn ? 2.6 : 0}
          toneMapped={false}
        />
      </mesh>

      {/* Mirrors */}
      {[-spec.width * 0.49, spec.width * 0.49].map((zSide) => (
        <mesh key={zSide} position={[-spec.length * 0.18, isMpv ? 1.06 : 0.94, zSide]}>
          <boxGeometry args={[0.2, 0.08, 0.14]} />
          <meshPhysicalMaterial
            color={paint.hex}
            metalness={paint.metalness}
            roughness={paint.roughness}
            clearcoat={1}
          />
        </mesh>
      ))}

      <AeroWheel
        position={[-spec.wheelBase, spec.wheelRadius, spec.width * 0.44]}
        radius={spec.wheelRadius}
        isSpinning={isSpinning}
      />
      <AeroWheel
        position={[-spec.wheelBase, spec.wheelRadius, -spec.width * 0.44]}
        radius={spec.wheelRadius}
        isSpinning={isSpinning}
      />
      <AeroWheel
        position={[spec.wheelBase, spec.wheelRadius, spec.width * 0.44]}
        radius={spec.wheelRadius}
        isSpinning={isSpinning}
      />
      <AeroWheel
        position={[spec.wheelBase, spec.wheelRadius, -spec.width * 0.44]}
        radius={spec.wheelRadius}
        isSpinning={isSpinning}
      />
    </group>
  );
}

"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { ToothArch } from "./ToothArch";

interface CameraRigProps {
  progress: MotionValue<number>; // 0..1 — progresso de entrada (aproximação cinematográfica)
}

function CameraRig({ progress }: CameraRigProps) {
  const { camera } = useThree();
  const startPos = useRef(new THREE.Vector3(0, 2.6, 11.5));
  const restPos = useRef(new THREE.Vector3(0, 0.75, 6.6));

  useFrame(() => {
    const introP = Math.min(1, progress.get() / 0.35);
    const eased = 1 - Math.pow(1 - introP, 3);
    camera.position.lerpVectors(startPos.current, restPos.current, eased);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function StudioLighting() {
  return (
    <>
      <ambientLight color={0x2a2a24} intensity={0.55} />
      <directionalLight
        color={0xfff2df}
        intensity={1.05}
        position={[2.6, 4.6, 3.2]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={14}
      />
      <directionalLight color={0xdbe4de} intensity={0.55} position={[-3.4, 1.6, -1.2]} />
      <pointLight color={0xa18a5a} intensity={0.9} distance={12} position={[0, 1.4, -3.6]} />
      <pointLight color={0x405247} intensity={0.35} distance={8} position={[0, -1.4, 2]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <shadowMaterial opacity={0.28} />
      </mesh>
    </>
  );
}

interface DentalArchSceneProps {
  introProgress: MotionValue<number>;
  scrollRotation: MotionValue<number>;
  reducedMotion: boolean;
}

export function DentalArchScene({
  introProgress,
  scrollRotation,
  reducedMotion,
}: DentalArchSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ fov: 38, near: 0.1, far: 100 }}
      style={{ touchAction: "none" }}
    >
      <Suspense fallback={null}>
        <CameraRig progress={introProgress} />
        <StudioLighting />
        <ToothArch scrollRotation={scrollRotation} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}

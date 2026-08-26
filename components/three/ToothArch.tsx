"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import {
  ARCH_ORDER,
  TOOTH_LABEL,
  TOOTH_SCALE,
  buildArchCurve,
  profileFlat,
  profilePointed,
} from "./toothGeometry";

const LATHE_SEGMENTS = 14;

interface ToothArchProps {
  scrollRotation: MotionValue<number>; // vindo do scroll da seção, somado à rotação
  reducedMotion: boolean;
}

interface ToothInstanceData {
  position: THREE.Vector3;
  rotationY: number;
  scale: THREE.Vector3;
  label: string;
  geometryKey: "flat" | "pointed";
  highlight: boolean;
  entryDelay: number;
  key: string;
}

export function ToothArch({ scrollRotation, reducedMotion }: ToothArchProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null!);
  // Rotação de arraste guardada em refs (não state) — lida a cada frame
  // dentro do useFrame, sem disparar re-render da árvore React a cada
  // movimento de mouse/dedo.
  const dragRot = useRef({ y: 0, x: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const idleStart = useRef(performance.now());

  // Eventos nativos no elemento do canvas (não nos meshes via R3F): assim
  // o arraste funciona em qualquer ponto do canvas, não só em cima de um
  // dente específico.
  useEffect(() => {
    const el = gl.domElement;

    function pointerFrom(e: PointerEvent | Touch) {
      return { x: e.clientX, y: e.clientY };
    }

    function onDown(e: PointerEvent) {
      dragging.current = true;
      last.current = pointerFrom(e);
      el.setPointerCapture?.(e.pointerId);
    }
    function onMove(e: PointerEvent) {
      if (!dragging.current) return;
      const p = pointerFrom(e);
      const dx = p.x - last.current.x;
      const dy = p.y - last.current.y;
      last.current = p;
      dragRot.current.y += dx * 0.0055;
      dragRot.current.x = Math.max(-0.32, Math.min(0.32, dragRot.current.x + dy * 0.0032));
    }
    function onUp() {
      dragging.current = false;
    }

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.style.touchAction = "none";

    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gl]);

  const geoFlat = useMemo(
    () => new THREE.LatheGeometry(profileFlat(), LATHE_SEGMENTS),
    []
  );
  const geoPointed = useMemo(
    () => new THREE.LatheGeometry(profilePointed(), LATHE_SEGMENTS),
    []
  );

  const enamelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: 0xf1ecdf, roughness: 0.42, metalness: 0.04 }),
    []
  );
  const enamelMatHi = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xfaf6ea,
        roughness: 0.3,
        metalness: 0.05,
        emissive: 0x2a2417,
        emissiveIntensity: 0.15,
      }),
    []
  );
  const gumMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xc98b85,
        roughness: 0.62,
        emissive: 0x1a0a08,
        emissiveIntensity: 0.06,
      }),
    []
  );

  const archCurve = useMemo(() => buildArchCurve(), []);

  const gumGeometry = useMemo(
    () => new THREE.TubeGeometry(archCurve, 90, 0.62, 10, false),
    [archCurve]
  );

  const teeth: ToothInstanceData[] = useMemo(() => {
    const n = ARCH_ORDER.length;
    return ARCH_ORDER.map((type, i) => {
      const cfg = TOOTH_SCALE[type];
      const t = i / (n - 1);
      const pos = archCurve.getPointAt(t).clone();
      pos.y -= 0.02;
      const tangent = archCurve.getTangentAt(t);
      const angleY = Math.atan2(tangent.x, tangent.z);

      return {
        position: pos,
        rotationY: angleY,
        scale: new THREE.Vector3(cfg.rx, cfg.ry, cfg.rz),
        label: TOOTH_LABEL[type],
        geometryKey: cfg.lathe,
        highlight: type === "central" || type === "canine",
        entryDelay: Math.abs(i - (n - 1) / 2) * 55,
        key: `${type}-${i}`,
      };
    });
  }, [archCurve]);

  useFrame(() => {
    const idleSway = reducedMotion
      ? 0
      : Math.sin((performance.now() - idleStart.current) * 0.00035) * 0.035;

    if (groupRef.current) {
      const targetY =
        0.28 + dragRot.current.y + scrollRotation.get() + (dragging.current ? 0 : idleSway);
      const targetX = -0.05 + dragRot.current.x;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.08;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      <mesh geometry={gumGeometry} material={gumMat} scale={[1, 0.34, 1]} position={[0, 0.62, 0]} receiveShadow />
      {teeth.map((tooth) => (
        <Tooth
          key={tooth.key}
          data={tooth}
          geometry={tooth.geometryKey === "pointed" ? geoPointed : geoFlat}
          material={tooth.highlight ? enamelMatHi : enamelMat}
        />
      ))}
    </group>
  );
}

interface ToothProps {
  data: ToothInstanceData;
  geometry: THREE.LatheGeometry;
  material: THREE.MeshStandardMaterial;
}

function Tooth({ data, geometry, material }: ToothProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const hoverT = useRef(0);
  const mountedAt = useRef(performance.now());

  useFrame(() => {
    if (!meshRef.current) return;
    const elapsed = performance.now() - mountedAt.current;

    // entrada escalonada (materializando)
    if (elapsed > data.entryDelay) {
      const e2 = Math.min(1, (elapsed - data.entryDelay) / 650);
      const eOut = 1 - Math.pow(1 - e2, 3);
      meshRef.current.scale.set(data.scale.x * eOut, data.scale.y * eOut, data.scale.z * eOut);
    } else {
      meshRef.current.scale.set(0.001, 0.001, 0.001);
    }

    // leve elevação no hover
    const target = hovered ? 1 : 0;
    hoverT.current += (target - hoverT.current) * 0.15;
    meshRef.current.position.y = data.position.y + hoverT.current * 0.09;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={data.position}
      rotation={[0, data.rotationY, 0]}
      castShadow
      receiveShadow
      onPointerOver={(e: any) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e: any) => {
        e.stopPropagation();
        setHovered(false);
      }}
      onClick={(e: any) => {
        e.stopPropagation();
        setShowTooltip(true);
        window.setTimeout(() => setShowTooltip(false), 2200);
      }}
    >
      {showTooltip && (
        <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="bg-bone text-ink font-mono text-[11px] tracking-wide px-3 py-2 rounded-[1px] shadow-lg whitespace-nowrap -translate-y-8">
            {data.label}
          </div>
        </Html>
      )}
    </mesh>
  );
}

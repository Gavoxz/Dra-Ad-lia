import * as THREE from "three";

// Perfis 2D (revolvidos em torno do eixo Y) que definem a silhueta de
// cada dente — não são primitivas óbvias (cubo/cápsula/esfera): a coroa
// nasce estreita na gengiva, alarga no corpo e fecha no topo, seguindo
// a lógica real de uma coroa dentária.
export function profileFlat(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.62, 0.0),
    new THREE.Vector2(0.78, 0.1),
    new THREE.Vector2(0.86, 0.3),
    new THREE.Vector2(0.9, 0.55),
    new THREE.Vector2(0.84, 0.78),
    new THREE.Vector2(0.66, 0.94),
    new THREE.Vector2(0.4, 1.02),
    new THREE.Vector2(0.0, 1.06),
  ];
}

export function profilePointed(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.58, 0.0),
    new THREE.Vector2(0.74, 0.12),
    new THREE.Vector2(0.8, 0.34),
    new THREE.Vector2(0.74, 0.62),
    new THREE.Vector2(0.54, 0.88),
    new THREE.Vector2(0.22, 1.08),
    new THREE.Vector2(0.0, 1.16),
  ];
}

export type ToothType = "central" | "lateral" | "canine" | "premolar" | "molar";

export const TOOTH_SCALE: Record<
  ToothType,
  { rx: number; ry: number; rz: number; lathe: "flat" | "pointed" }
> = {
  central: { rx: 0.15, ry: 0.34, rz: 0.13, lathe: "flat" },
  lateral: { rx: 0.125, ry: 0.3, rz: 0.115, lathe: "flat" },
  canine: { rx: 0.135, ry: 0.38, rz: 0.135, lathe: "pointed" },
  premolar: { rx: 0.155, ry: 0.27, rz: 0.155, lathe: "flat" },
  molar: { rx: 0.205, ry: 0.25, rz: 0.19, lathe: "flat" },
};

export const TOOTH_LABEL: Record<ToothType, string> = {
  central: "Incisivo central",
  lateral: "Incisivo lateral",
  canine: "Canino",
  premolar: "Pré-molar",
  molar: "Molar",
};

// Ordem anatômica ao longo da arcada superior, simétrica a partir do centro.
export const ARCH_ORDER: ToothType[] = [
  "molar",
  "molar",
  "premolar",
  "premolar",
  "canine",
  "lateral",
  "central",
  "central",
  "lateral",
  "canine",
  "premolar",
  "premolar",
  "molar",
  "molar",
];

// Curva do arco dentário (elipse parcial), usada para posicionar
// tanto os dentes quanto a faixa de gengiva.
export function buildArchCurve(): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  const segments = 40;
  const radiusX = 2.5;
  const radiusZ = 1.55;
  for (let s = 0; s <= segments; s++) {
    const t = s / segments;
    const angle = Math.PI * 0.06 + t * (Math.PI * 0.88);
    const x = Math.cos(angle) * radiusX;
    const z = -Math.sin(angle) * radiusZ + radiusZ * 0.42;
    const y = Math.sin(t * Math.PI) * 0.05;
    points.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(points);
}

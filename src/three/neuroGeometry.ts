import * as THREE from 'three';
import type { StructureId } from '../data/slidesData';

export interface TractBundle {
  id: StructureId;
  color: number;
  curves: THREE.CatmullRomCurve3[];
  meshes: THREE.Mesh[];
  material: THREE.MeshStandardMaterial;
  particles: THREE.InstancedMesh;
  particleCount: number;
  phaseOffsets: number[];
  speedFactor: number;
  arrows: THREE.Mesh[];
}

export interface NeuroRig {
  root: THREE.Group;
  cortexMaterials: THREE.MeshPhysicalMaterial[];
  motorCortexGroup: THREE.Group;
  motorCortexMat: THREE.MeshStandardMaterial;
  internalCapsuleGroup: THREE.Group;
  thalamusGroup: THREE.Group;
  basalGangliaGroup: THREE.Group;
  substantiaNigraGroup: THREE.Group;
  redNucleusGroup: THREE.Group;
  reticularGroup: THREE.Group;
  vestibularGroup: THREE.Group;
  tectumGroup: THREE.Group;
  cerebellumGroup: THREE.Group;
  brainstemGroup: THREE.Group;
  spinalCordGroup: THREE.Group;
  lowerMotorGroup: THREE.Group;
  neuralArcsGroup: THREE.Group;
  impulseArrowsGroup: THREE.Group;
  tracts: Record<string, TractBundle>;
  interactiveMeshes: THREE.Object3D[];
  highlightMaterials: Partial<Record<StructureId, THREE.MeshStandardMaterial[]>>;
  baseEmissive: Map<THREE.MeshStandardMaterial, number>;
  disposables: { dispose: () => void }[];
  updateParticles: (elapsed: number, speedMultiplier: number) => void;
}

const _tempPos = new THREE.Vector3();
const _tempTan = new THREE.Vector3();
const _tempMat = new THREE.Matrix4();
const _tempQuat = new THREE.Quaternion();
const _tempScale = new THREE.Vector3();
const _upAxis = new THREE.Vector3(0, 1, 0);

/** Generates a procedural cortical gyri/sulci bump + subtle color canvas texture. */
function createCortexTextures(): { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;

      // Multi-octave organic wave interference simulating cortical folds (gyri & sulci)
      const w1 = Math.sin(u * 5 + Math.cos(v * 4) * 1.4);
      const w2 = Math.cos(v * 6 + Math.sin(u * 5) * 1.3);
      const w3 = Math.sin((u + v) * 8 + Math.cos((u - v) * 6) * 0.9);
      const w4 = Math.cos(u * 12 - v * 11) * 0.35;

      const ridge = 0.5 + 0.5 * Math.tanh((w1 + w2 + w3 * 0.6 + w4) * 0.85);
      // Darker sulcus troughs, luminous slate-blue gyri crests
      const bVal = Math.floor(ridge * 255);
      const r = Math.floor(46 + ridge * 64);
      const g = Math.floor(72 + ridge * 92);
      const b = Math.floor(118 + ridge * 108);

      const idx = (y * size + x) * 4;
      cImg.data[idx] = r;
      cImg.data[idx + 1] = g;
      cImg.data[idx + 2] = b;
      cImg.data[idx + 3] = 255;

      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { colorMap, bumpMap };
}

/** Creates an anatomically shaped cerebral hemisphere with gyri/sulci displacement. */
function buildHemisphereGeometry(side: -1 | 1): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1.18, 56, 40);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Flatten medial wall where longitudinal fissure separates hemispheres
    if (side === 1 && x < 0) x *= 0.24;
    if (side === -1 && x > 0) x *= 0.24;

    // Elongate anterior-posterior (frontal to occipital)
    z *= 1.56;
    // Slight height profile tapering front & back
    y *= 1.06;
    x *= 0.84;

    // Temporal lobe protrusion inferior-laterally
    const temporalMask =
      Math.exp(-Math.pow((z - 0.12) / 0.92, 2)) *
      Math.exp(-Math.pow((y + 0.42) / 0.52, 2));
    if (x * side > 0.18) {
      x += side * temporalMask * 0.34;
      y -= temporalMask * 0.22;
    }

    // Subtle frontal pole fullness and occipital taper
    if (z < -0.5) {
      const occ = Math.min(1, (-z - 0.5) / 1.4);
      x *= 1 - occ * 0.18;
      y *= 1 - occ * 0.15;
    }
    if (z > 0.6) {
      const fro = Math.min(1, (z - 0.6) / 1.3);
      y *= 1 - fro * 0.12;
      x *= 1 - fro * 0.1;
    }

    // Flatten base slightly
    if (y < -0.45) {
      y = -0.45 + (y + 0.45) * 0.42;
    }

    // Organic cortical gyri/sulci folding relief
    const fold =
      Math.sin(x * 7.2 + z * 5.8) * Math.cos(y * 7.4 - z * 4.5) * 0.045 +
      Math.sin(y * 10.5 + x * 8.1) * 0.022;
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    x += (x / len) * fold;
    y += (y / len) * fold;
    z += (z / len) * fold;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/** Creates a pair of curved cerebellum hemispheres with folia striations. */
function buildCerebellumGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.62, 40, 28);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 1.1;
    let y = pos.getY(i) * 0.72;
    let z = pos.getZ(i) * 0.88;
    // Fine horizontal cerebellar folia ridges
    const folia = Math.sin(y * 34 + Math.cos(x * 6) * 1.2) * 0.022;
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    x += (x / len) * folia;
    z += (z / len) * folia;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Creates a sculpted anatomical brainstem profile via LatheGeometry + anterior pons bulge. */
function buildBrainstemGeometry(): THREE.BufferGeometry {
  const points = [
    new THREE.Vector2(0.24, -1.78), // Bottom of medulla -> cord
    new THREE.Vector2(0.29, -1.42), // Decussation level
    new THREE.Vector2(0.36, -0.96), // Upper medulla
    new THREE.Vector2(0.42, -0.74), // Pontomedullary junction
    new THREE.Vector2(0.56, -0.46), // Pons bulge
    new THREE.Vector2(0.48, -0.18), // Upper pons
    new THREE.Vector2(0.41, 0.14),  // Midbrain
    new THREE.Vector2(0.52, 0.44),  // Superior midbrain / peduncles
  ];
  const geo = new THREE.LatheGeometry(points, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    // Push pons anteriorly (+Z) so profile looks distinctly human
    const ponsBulge = Math.exp(-Math.pow((y + 0.46) / 0.28, 2));
    if (z > 0) {
      z += ponsBulge * 0.22;
    } else {
      z *= 0.85;
    }
    pos.setXYZ(i, x * 1.05, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Registers a mesh on raycasting layer 1 with structureId metadata. */
function tagInteractive(
  mesh: THREE.Object3D,
  structureId: StructureId,
  list: THREE.Object3D[],
) {
  mesh.userData.structureId = structureId;
  mesh.layers.enable(1);
  list.push(mesh);
}

export function buildNeuroRig(): NeuroRig {
  const disposables: { dispose: () => void }[] = [];
  const root = new THREE.Group();
  const interactiveMeshes: THREE.Object3D[] = [];
  const highlightMaterials: Partial<Record<StructureId, THREE.MeshStandardMaterial[]>> = {};
  const baseEmissive = new Map<THREE.MeshStandardMaterial, number>();

  const registerMat = (id: StructureId, mat: THREE.MeshStandardMaterial) => {
    if (!highlightMaterials[id]) highlightMaterials[id] = [];
    highlightMaterials[id]!.push(mat);
    baseEmissive.set(mat, mat.emissiveIntensity);
    disposables.push(mat);
    return mat;
  };

  // --- 1. Cerebral Hemispheres (Translucent cortical shell) ---
  const { colorMap, bumpMap } = createCortexTextures();
  disposables.push(colorMap, bumpMap);

  const cortexMaterials: THREE.MeshPhysicalMaterial[] = [];
  ([-1, 1] as const).forEach((side) => {
    const geo = buildHemisphereGeometry(side);
    disposables.push(geo);

    const mat = new THREE.MeshPhysicalMaterial({
      color: 0x6ea8d8,
      map: colorMap,
      bumpMap,
      bumpScale: 0.06,
      roughness: 0.56,
      metalness: 0.08,
      clearcoat: 0.32,
      clearcoatRoughness: 0.42,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    cortexMaterials.push(mat);
    disposables.push(mat);

    const hemi = new THREE.Mesh(geo, mat);
    hemi.position.set(side * 0.72, 1.38, 0.05);
    hemi.renderOrder = 3;
    tagInteractive(hemi, 'cerebrum', interactiveMeshes);
    root.add(hemi);
  });

  // Inner subtle structural wireframe aura inside hemispheres for high-tech neuroscience look
  const innerWireGeo = new THREE.IcosahedronGeometry(1.75, 2);
  disposables.push(innerWireGeo);
  const innerWireMat = new THREE.MeshBasicMaterial({
    color: 0x0ea5e9,
    wireframe: true,
    transparent: true,
    opacity: 0.045,
    depthWrite: false,
  });
  disposables.push(innerWireMat);
  const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat);
  innerWire.scale.set(1.02, 0.72, 1.15);
  innerWire.position.set(0, 1.42, 0.05);
  root.add(innerWire);

  // --- 2. Primary Motor Cortex (Precentral Gyrus glowing ridge) ---
  const motorCortexGroup = new THREE.Group();
  const motorCortexMat = registerMat(
    'motor_cortex',
    new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.2,
      transparent: true,
      opacity: 0.92,
    }),
  );

  ([-1, 1] as const).forEach((side) => {
    const mcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 2.52, 0.28),
      new THREE.Vector3(side * 0.75, 2.38, 0.36),
      new THREE.Vector3(side * 1.28, 1.98, 0.42),
      new THREE.Vector3(side * 1.56, 1.48, 0.48),
      new THREE.Vector3(side * 1.58, 1.12, 0.56),
    ]);
    const mcGeo = new THREE.TubeGeometry(mcCurve, 32, 0.145, 16, false);
    disposables.push(mcGeo);
    const mcMesh = new THREE.Mesh(mcGeo, motorCortexMat);
    tagInteractive(mcMesh, 'motor_cortex', interactiveMeshes);
    motorCortexGroup.add(mcMesh);

    // Subtle secondary halo strip along motor cortex
    const haloGeo = new THREE.TubeGeometry(mcCurve, 28, 0.22, 12, false);
    disposables.push(haloGeo);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(haloMat);
    motorCortexGroup.add(new THREE.Mesh(haloGeo, haloMat));
  });
  root.add(motorCortexGroup);

  // --- 3. Cerebellum ---
  const cerebellumGroup = new THREE.Group();
  const cerebGeo = buildCerebellumGeometry();
  disposables.push(cerebGeo);
  const cerebMat = registerMat(
    'cerebellum',
    new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x3730a3,
      emissiveIntensity: 0.25,
      roughness: 0.58,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    }),
  );
  ([-1, 1] as const).forEach((side) => {
    const lobe = new THREE.Mesh(cerebGeo, cerebMat);
    lobe.position.set(side * 0.62, -0.52, -0.95);
    lobe.rotation.y = side * -0.18;
    tagInteractive(lobe, 'cerebellum', interactiveMeshes);
    cerebellumGroup.add(lobe);
  });
  root.add(cerebellumGroup);

  // --- 4. Brainstem (Midbrain, Pons, Medulla Oblongata) ---
  const brainstemGroup = new THREE.Group();
  const bsGeo = buildBrainstemGeometry();
  disposables.push(bsGeo);
  const bsMat = registerMat(
    'brainstem',
    new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x1e293b,
      emissiveIntensity: 0.22,
      roughness: 0.62,
      metalness: 0.08,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
  );
  const bsMesh = new THREE.Mesh(bsGeo, bsMat);
  bsMesh.position.set(0, 0, -0.05);
  bsMesh.renderOrder = 2;
  tagInteractive(bsMesh, 'brainstem', interactiveMeshes);
  brainstemGroup.add(bsMesh);

  // Medullary Pyramids (paired anterior ridges on the medulla)
  const pyrMat = registerMat(
    'medullary_pyramids',
    new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.2,
      transparent: true,
      opacity: 0.85,
    }),
  );
  const pyrGeo = new THREE.CapsuleGeometry(0.11, 0.56, 10, 16);
  disposables.push(pyrGeo);
  ([-1, 1] as const).forEach((side) => {
    const pyr = new THREE.Mesh(pyrGeo, pyrMat);
    pyr.position.set(side * 0.14, -1.16, 0.22);
    pyr.rotation.z = side * -0.08;
    tagInteractive(pyr, 'medullary_pyramids', interactiveMeshes);
    brainstemGroup.add(pyr);
  });

  // Subtle decussation node marker ring at Y = -1.52
  const decGeo = new THREE.TorusGeometry(0.24, 0.025, 10, 32);
  disposables.push(decGeo);
  const decMat = registerMat(
    'decussation',
    new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.3,
      transparent: true,
      opacity: 0.85,
    }),
  );
  const decRing = new THREE.Mesh(decGeo, decMat);
  decRing.position.set(0, -1.52, 0.14);
  decRing.rotation.x = Math.PI / 2;
  tagInteractive(decRing, 'decussation', interactiveMeshes);
  brainstemGroup.add(decRing);
  root.add(brainstemGroup);

  // --- 5. Spinal Cord + Butterfly Gray Matter + Vertebral Rings ---
  const spinalCordGroup = new THREE.Group();
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.72, -0.04),
    new THREE.Vector3(0, -2.55, 0.04),
    new THREE.Vector3(0, -3.55, -0.08),
    new THREE.Vector3(0, -4.55, 0.02),
    new THREE.Vector3(0, -5.05, 0.0),
  ]);
  const cordGeo = new THREE.TubeGeometry(cordCurve, 44, 0.21, 20, false);
  disposables.push(cordGeo);
  const cordMat = registerMat(
    'spinal_cord',
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.24,
      roughness: 0.52,
      metalness: 0.12,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    }),
  );
  const cordMesh = new THREE.Mesh(cordGeo, cordMat);
  cordMesh.renderOrder = 1;
  tagInteractive(cordMesh, 'spinal_cord', interactiveMeshes);
  spinalCordGroup.add(cordMesh);

  // Translucent vertebral disc segments giving clear anatomical scale
  const vertGeo = new THREE.TorusGeometry(0.36, 0.032, 8, 28);
  disposables.push(vertGeo);
  const vertMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.65,
    metalness: 0.15,
    transparent: true,
    opacity: 0.22,
  });
  disposables.push(vertMat);
  for (let i = 0; i < 8; i++) {
    const t = 0.08 + i * 0.12;
    const p = cordCurve.getPoint(t);
    const ring = new THREE.Mesh(vertGeo, vertMat);
    ring.position.copy(p);
    ring.rotation.x = Math.PI / 2;
    spinalCordGroup.add(ring);
  }

  // Paired spinal nerve root pairs along cervical/thoracic/lumbar segments
  const rootPairGeo = new THREE.CylinderGeometry(0.024, 0.015, 0.55, 8);
  disposables.push(rootPairGeo);
  const rootPairMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0369a1,
    emissiveIntensity: 0.3,
    roughness: 0.45,
    transparent: true,
    opacity: 0.55,
  });
  disposables.push(rootPairMat);
  for (let i = 0; i < 7; i++) {
    const p = cordCurve.getPoint(0.14 + i * 0.125);
    ([-1, 1] as const).forEach((side) => {
      const nerve = new THREE.Mesh(rootPairGeo, rootPairMat);
      nerve.position.set(p.x + side * 0.34, p.y - 0.06, p.z);
      nerve.rotation.z = side * 1.18;
      spinalCordGroup.add(nerve);
    });
  }
  root.add(spinalCordGroup);

  // --- 6. Internal Capsule (paired chevron funnels) ---
  const internalCapsuleGroup = new THREE.Group();
  const icMat = registerMat(
    'internal_capsule',
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      roughness: 0.3,
      metalness: 0.15,
      transparent: true,
      opacity: 0.6,
    }),
  );
  ([-1, 1] as const).forEach((side) => {
    const icShape = new THREE.BoxGeometry(0.14, 0.92, 0.72);
    disposables.push(icShape);
    const ic = new THREE.Mesh(icShape, icMat);
    ic.position.set(side * 0.66, 0.86, 0.14);
    ic.rotation.z = side * -0.44;
    tagInteractive(ic, 'internal_capsule', interactiveMeshes);
    internalCapsuleGroup.add(ic);
  });
  root.add(internalCapsuleGroup);

  // --- 7. Thalamus (paired ovoid relay hubs) ---
  const thalamusGroup = new THREE.Group();
  const thalGeo = new THREE.SphereGeometry(0.32, 24, 18);
  disposables.push(thalGeo);
  const thalMat = registerMat(
    'thalamus',
    new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4338ca,
      emissiveIntensity: 0.42,
      roughness: 0.42,
      metalness: 0.12,
      transparent: true,
      opacity: 0.78,
    }),
  );
  ([-1, 1] as const).forEach((side) => {
    const th = new THREE.Mesh(thalGeo, thalMat);
    th.scale.set(0.86, 0.96, 1.38);
    th.position.set(side * 0.36, 0.76, -0.14);
    tagInteractive(th, 'thalamus', interactiveMeshes);
    thalamusGroup.add(th);
  });
  root.add(thalamusGroup);

  // --- 8. Basal Ganglia (Caudate C-loop + Putamen/Globus Pallidus) ---
  const basalGangliaGroup = new THREE.Group();
  const bgMat = registerMat(
    'basal_ganglia',
    new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.68,
      roughness: 0.34,
      metalness: 0.18,
      transparent: true,
      opacity: 0.88,
    }),
  );
  const lentiformGeo = new THREE.SphereGeometry(0.33, 24, 18);
  disposables.push(lentiformGeo);
  ([-1, 1] as const).forEach((side) => {
    // Putamen / Globus pallidus (lentiform nucleus)
    const lent = new THREE.Mesh(lentiformGeo, bgMat);
    lent.scale.set(0.68, 0.86, 1.35);
    lent.position.set(side * 0.92, 0.78, 0.18);
    tagInteractive(lent, 'basal_ganglia', interactiveMeshes);
    basalGangliaGroup.add(lent);

    // Caudate nucleus curving over thalamus
    const caudateCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.34, 1.18, 0.66),
      new THREE.Vector3(side * 0.44, 1.34, 0.18),
      new THREE.Vector3(side * 0.56, 1.24, -0.38),
      new THREE.Vector3(side * 0.72, 0.92, -0.68),
      new THREE.Vector3(side * 0.82, 0.58, -0.36),
    ]);
    const caudGeo = new THREE.TubeGeometry(caudateCurve, 28, 0.11, 12, false);
    disposables.push(caudGeo);
    const caud = new THREE.Mesh(caudGeo, bgMat);
    tagInteractive(caud, 'basal_ganglia', interactiveMeshes);
    basalGangliaGroup.add(caud);
  });
  root.add(basalGangliaGroup);

  // --- 9. Substantia Nigra (midbrain dopamine crescents) ---
  const substantiaNigraGroup = new THREE.Group();
  const snMat = registerMat(
    'substantia_nigra',
    new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x9333ea,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.28,
    }),
  );
  const snGeo = new THREE.CapsuleGeometry(0.085, 0.24, 10, 14);
  disposables.push(snGeo);
  ([-1, 1] as const).forEach((side) => {
    const sn = new THREE.Mesh(snGeo, snMat);
    sn.position.set(side * 0.24, 0.16, 0.12);
    sn.rotation.z = side * 0.78;
    sn.rotation.y = side * 0.24;
    tagInteractive(sn, 'substantia_nigra', interactiveMeshes);
    substantiaNigraGroup.add(sn);
  });
  root.add(substantiaNigraGroup);

  // --- 10. Red Nucleus (midbrain paired coral-amber ovals) ---
  const redNucleusGroup = new THREE.Group();
  const rnMat = registerMat(
    'red_nucleus',
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.95,
      roughness: 0.26,
      metalness: 0.24,
    }),
  );
  const rnGeo = new THREE.SphereGeometry(0.14, 20, 16);
  disposables.push(rnGeo);
  ([-1, 1] as const).forEach((side) => {
    const rn = new THREE.Mesh(rnGeo, rnMat);
    rn.scale.set(0.95, 1.15, 0.95);
    rn.position.set(side * 0.16, 0.22, -0.05);
    tagInteractive(rn, 'red_nucleus', interactiveMeshes);
    redNucleusGroup.add(rn);
  });
  root.add(redNucleusGroup);

  // --- 11. Reticular Formation (brainstem central emerald core) ---
  const reticularGroup = new THREE.Group();
  const rfMat = registerMat(
    'reticular_formation',
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.85,
      roughness: 0.35,
      metalness: 0.2,
      transparent: true,
      opacity: 0.88,
    }),
  );
  const rfGeo = new THREE.CapsuleGeometry(0.16, 0.88, 12, 16);
  disposables.push(rfGeo);
  const rfCore = new THREE.Mesh(rfGeo, rfMat);
  rfCore.position.set(0, -0.68, -0.18);
  tagInteractive(rfCore, 'reticular_formation', interactiveMeshes);
  reticularGroup.add(rfCore);
  // Subtle satellite reticular nodes
  const nodeGeo = new THREE.SphereGeometry(0.055, 10, 8);
  disposables.push(nodeGeo);
  for (let i = 0; i < 8; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const node = new THREE.Mesh(nodeGeo, rfMat);
    node.position.set(side * 0.18, -0.25 - i * 0.13, -0.12 + (i % 3) * 0.05);
    tagInteractive(node, 'reticular_formation', interactiveMeshes);
    reticularGroup.add(node);
  }
  root.add(reticularGroup);

  // --- 12. Vestibular Nuclei (paired balance clusters) ---
  const vestibularGroup = new THREE.Group();
  const vnMat = registerMat(
    'vestibular_nuclei',
    new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x6366f1,
      emissiveIntensity: 0.92,
      roughness: 0.28,
      metalness: 0.22,
    }),
  );
  const vnGeo = new THREE.SphereGeometry(0.125, 18, 14);
  disposables.push(vnGeo);
  ([-1, 1] as const).forEach((side) => {
    const vn = new THREE.Mesh(vnGeo, vnMat);
    vn.scale.set(1.1, 1.35, 0.9);
    vn.position.set(side * 0.31, -0.92, -0.24);
    tagInteractive(vn, 'vestibular_nuclei', interactiveMeshes);
    vestibularGroup.add(vn);
  });
  root.add(vestibularGroup);

  // --- 13. Superior Colliculus / Tectum (dorsal midbrain pair) ---
  const tectumGroup = new THREE.Group();
  const tcMat = registerMat(
    'superior_colliculus',
    new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0xdb2777,
      emissiveIntensity: 0.95,
      roughness: 0.26,
      metalness: 0.22,
    }),
  );
  const tcGeo = new THREE.SphereGeometry(0.11, 16, 12);
  disposables.push(tcGeo);
  ([-1, 1] as const).forEach((side) => {
    const tc = new THREE.Mesh(tcGeo, tcMat);
    tc.position.set(side * 0.14, 0.28, -0.36);
    tagInteractive(tc, 'superior_colliculus', interactiveMeshes);
    tectumGroup.add(tc);
  });
  root.add(tectumGroup);

  // --- 14. Descending Tracts + Instanced Nerve Impulse Particles ---
  const tracts: Record<string, TractBundle> = {};
  const particleSphereGeo = new THREE.SphereGeometry(0.058, 10, 8);
  const arrowConeGeo = new THREE.ConeGeometry(0.095, 0.24, 12);
  disposables.push(particleSphereGeo, arrowConeGeo);

  const createTract = (
    id: StructureId,
    colorHex: number,
    curves: THREE.CatmullRomCurve3[],
    radius: number,
    particlesPerCurve: number,
    speedFactor: number,
    addArrows = false,
  ): TractBundle => {
    const mat = registerMat(
      id,
      new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.65,
        roughness: 0.25,
        metalness: 0.25,
        transparent: true,
        opacity: 0.85,
      }),
    );

    const meshes: THREE.Mesh[] = [];
    const arrows: THREE.Mesh[] = [];

    curves.forEach((curve) => {
      const geo = new THREE.TubeGeometry(curve, 64, radius, 12, false);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      tagInteractive(mesh, id, interactiveMeshes);
      root.add(mesh);
      meshes.push(mesh);

      if (addArrows) {
        [0.18, 0.42, 0.66, 0.86].forEach((t) => {
          const arrow = new THREE.Mesh(arrowConeGeo, mat);
          const p = curve.getPoint(t);
          const tan = curve.getTangent(t).normalize();
          arrow.position.copy(p);
          arrow.quaternion.setFromUnitVectors(_upAxis, tan);
          impulseArrowsGroup.add(arrow);
          arrows.push(arrow);
        });
      }
    });

    const totalParticles = curves.length * particlesPerCurve;
    const pMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    pMat.color.setHex(colorHex).lerp(new THREE.Color(0xffffff), 0.62);
    disposables.push(pMat);

    const particles = new THREE.InstancedMesh(particleSphereGeo, pMat, totalParticles);
    particles.frustumCulled = false;
    root.add(particles);

    const phaseOffsets: number[] = [];
    for (let i = 0; i < totalParticles; i++) {
      phaseOffsets.push((i % particlesPerCurve) / particlesPerCurve);
    }

    return {
      id,
      color: colorHex,
      curves,
      meshes,
      material: mat,
      particles,
      particleCount: totalParticles,
      phaseOffsets,
      speedFactor,
      arrows,
    };
  };

  const impulseArrowsGroup = new THREE.Group();
  root.add(impulseArrowsGroup);

  // PYRAMIDAL 1: Lateral Corticospinal Tract (shows dramatic X decussation in medulla!)
  const cstCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.15, 2.12, 0.42), // 1. Primary Motor Cortex
        new THREE.Vector3(side * 0.94, 1.56, 0.28), // Corona radiata
        new THREE.Vector3(side * 0.62, 0.86, 0.16), // 2. Internal Capsule
        new THREE.Vector3(side * 0.32, 0.12, 0.2),  // 3. Midbrain Cerebral Peduncle
        new THREE.Vector3(side * 0.22, -0.52, 0.28),// Pons
        new THREE.Vector3(side * 0.13, -1.18, 0.22),// 4. Medullary Pyramid
        new THREE.Vector3(0.0, -1.52, 0.14),        // 5. Pyramidal Decussation (X-CROSS!)
        new THREE.Vector3(-side * 0.14, -1.96, 0.04),// Crossed contralateral cord!
        new THREE.Vector3(-side * 0.14, -2.75, 0.06),// 6. Lateral Spinal Cord
        new THREE.Vector3(-side * 0.14, -3.7, -0.05),
        new THREE.Vector3(-side * 0.13, -4.85, 0.02),
      ]),
  );
  tracts.corticospinal_tract = createTract(
    'corticospinal_tract',
    0x22d3ee,
    cstCurves,
    0.042,
    8,
    1.0,
    true,
  );

  // PYRAMIDAL 2: Corticobulbar Tract (cortex -> cranial nerve motor nuclei in brainstem)
  const cbtCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.52, 1.38, 0.5),
        new THREE.Vector3(side * 0.92, 1.05, 0.32),
        new THREE.Vector3(side * 0.48, 0.72, 0.22),
        new THREE.Vector3(side * 0.24, 0.08, 0.06),
        new THREE.Vector3(side * 0.14, -0.45, -0.04),
        new THREE.Vector3(-side * 0.18, -0.78, -0.08),
      ]),
  );
  tracts.corticobulbar_tract = createTract(
    'corticobulbar_tract',
    0x60a5fa,
    cbtCurves,
    0.032,
    5,
    0.9,
    false,
  );

  // EXTRAPYRAMIDAL 1: Rubrospinal Tract (Red Nucleus -> crosses in midbrain -> lateral cord)
  const rubroCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.16, 0.22, -0.05),
        new THREE.Vector3(0.0, 0.02, -0.02), // Ventral tegmental decussation
        new THREE.Vector3(-side * 0.22, -0.42, -0.08),
        new THREE.Vector3(-side * 0.22, -1.18, -0.06),
        new THREE.Vector3(-side * 0.17, -2.25, -0.04),
        new THREE.Vector3(-side * 0.17, -3.55, -0.12),
        new THREE.Vector3(-side * 0.15, -4.65, -0.04),
      ]),
  );
  tracts.rubrospinal_tract = createTract(
    'rubrospinal_tract',
    0xf59e0b,
    rubroCurves,
    0.032,
    6,
    0.82,
    false,
  );

  // EXTRAPYRAMIDAL 2: Reticulospinal Tract (Reticular Formation -> ipsilateral medial cord)
  const retCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.12, -0.42, -0.18),
        new THREE.Vector3(side * 0.14, -1.18, -0.14),
        new THREE.Vector3(side * 0.08, -2.2, -0.08),
        new THREE.Vector3(side * 0.08, -3.55, -0.15),
        new THREE.Vector3(side * 0.07, -4.75, -0.06),
      ]),
  );
  tracts.reticulospinal_tract = createTract(
    'reticulospinal_tract',
    0x10b981,
    retCurves,
    0.03,
    6,
    0.72,
    false,
  );

  // EXTRAPYRAMIDAL 3: Vestibulospinal Tract (Vestibular Nuclei -> ipsilateral anterior cord)
  const vestCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.31, -0.92, -0.24),
        new THREE.Vector3(side * 0.24, -1.42, -0.02),
        new THREE.Vector3(side * 0.1, -2.25, 0.14),
        new THREE.Vector3(side * 0.1, -3.65, 0.02),
        new THREE.Vector3(side * 0.09, -4.85, 0.1),
      ]),
  );
  tracts.vestibulospinal_tract = createTract(
    'vestibulospinal_tract',
    0xa855f7,
    vestCurves,
    0.032,
    6,
    0.78,
    false,
  );

  // EXTRAPYRAMIDAL 4: Tectospinal Tract (Superior Colliculus -> crosses -> cervical cord)
  const tectoCurves = ([-1, 1] as const).map(
    (side) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.14, 0.28, -0.36),
        new THREE.Vector3(0.0, 0.06, -0.24),
        new THREE.Vector3(-side * 0.06, -0.58, -0.22),
        new THREE.Vector3(-side * 0.05, -1.35, -0.05),
        new THREE.Vector3(-side * 0.05, -2.35, 0.1),
        new THREE.Vector3(-side * 0.05, -2.95, 0.12),
      ]),
  );
  tracts.tectospinal_tract = createTract(
    'tectospinal_tract',
    0xec4899,
    tectoCurves,
    0.026,
    5,
    0.95,
    false,
  );

  // --- 15. Lower Motor Neuron Exit + Stylized Skeletal Muscle Effector ---
  const lowerMotorGroup = new THREE.Group();
  const lmnMat = registerMat(
    'lower_motor_neuron',
    new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.78,
      roughness: 0.3,
      metalness: 0.2,
    }),
  );
  const lmnCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.14, -3.12, 0.03),
    new THREE.Vector3(0.55, -3.15, 0.1),
    new THREE.Vector3(1.05, -3.18, 0.08),
    new THREE.Vector3(1.42, -3.14, 0.06),
  ]);
  const lmnGeo = new THREE.TubeGeometry(lmnCurve, 24, 0.04, 10, false);
  disposables.push(lmnGeo);
  const lmnMesh = new THREE.Mesh(lmnGeo, lmnMat);
  tagInteractive(lmnMesh, 'lower_motor_neuron', interactiveMeshes);
  lowerMotorGroup.add(lmnMesh);

  // Stylized skeletal muscle belly bundle (calm clinical translucent teal-indigo)
  const muscleMat = registerMat(
    'lower_motor_neuron',
    new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.32,
      roughness: 0.42,
      metalness: 0.12,
      transparent: true,
      opacity: 0.85,
    }),
  );
  const muscleGeo = new THREE.CapsuleGeometry(0.18, 0.72, 12, 18);
  disposables.push(muscleGeo);
  const muscleMesh = new THREE.Mesh(muscleGeo, muscleMat);
  muscleMesh.position.set(1.56, -3.14, 0.06);
  muscleMesh.rotation.z = Math.PI / 2;
  muscleMesh.scale.set(1.0, 1.0, 0.72);
  tagInteractive(muscleMesh, 'lower_motor_neuron', interactiveMeshes);
  lowerMotorGroup.add(muscleMesh);
  root.add(lowerMotorGroup);

  // --- 16. Ambient Glowing Neural Connection Arcs (Title & Thank You slides) ---
  const neuralArcsGroup = new THREE.Group();
  const arcMatCyan = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const arcMatPurple = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  disposables.push(arcMatCyan, arcMatPurple);

  const arcDefs: [number[], number[], number[], boolean][] = [
    [[-1.3, 1.8, 1.1], [-0.2, 2.9, 0.6], [1.4, 2.0, 0.8], true],
    [[-1.5, 1.1, -0.7], [-0.3, 2.4, -1.6], [1.5, 1.2, -0.6], false],
    [[-1.2, 0.5, 1.4], [0.0, 1.5, 2.3], [1.3, 0.6, 1.3], true],
    [[-0.9, 2.3, 0.2], [0.1, 3.1, -0.6], [1.1, 1.9, -1.2], false],
    [[-1.6, 0.8, 0.2], [-2.1, 1.9, -0.2], [-1.1, 2.5, 0.5], true],
    [[1.6, 0.8, 0.2], [2.1, 1.9, -0.2], [1.1, 2.5, 0.5], false],
  ];
  arcDefs.forEach(([a, b, c, isCyan]) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(a[0], a[1], a[2]),
      new THREE.Vector3(b[0], b[1], b[2]),
      new THREE.Vector3(c[0], c[1], c[2]),
    ]);
    const geo = new THREE.TubeGeometry(curve, 32, 0.012, 6, false);
    disposables.push(geo);
    neuralArcsGroup.add(new THREE.Mesh(geo, isCyan ? arcMatCyan : arcMatPurple));
  });

  // Subtle floating synaptic star nodes around brain
  const starCount = 120;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2.45 + Math.random() * 1.4;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = 0.9 + r * Math.cos(phi) * 0.72;
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0x7dd3fc,
    size: 0.055,
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  disposables.push(starGeo, starMat);
  neuralArcsGroup.add(new THREE.Points(starGeo, starMat));
  root.add(neuralArcsGroup);

  // Zero-GC per-frame particle impulse update
  const updateParticles = (elapsed: number, speedMultiplier: number) => {
    const tractKeys = Object.keys(tracts);
    for (let k = 0; k < tractKeys.length; k++) {
      const tract = tracts[tractKeys[k]];
      if (!tract.particles.visible) continue;

      const perCurve = Math.floor(tract.particleCount / tract.curves.length);
      for (let i = 0; i < tract.particleCount; i++) {
        const curveIdx = Math.floor(i / perCurve);
        const curve = tract.curves[curveIdx];
        if (!curve) continue;

        const t = (elapsed * speedMultiplier * tract.speedFactor + tract.phaseOffsets[i]) % 1;
        curve.getPointAt(t, _tempPos);
        curve.getTangentAt(t, _tempTan);

        // Gently fade size at start & end of tract
        const edge = Math.sin(t * Math.PI);
        const s = 0.65 + edge * 0.75;
        _tempScale.setScalar(s);
        _tempQuat.setFromUnitVectors(_upAxis, _tempTan.normalize());
        _tempMat.compose(_tempPos, _tempQuat, _tempScale);
        tract.particles.setMatrixAt(i, _tempMat);
      }
      tract.particles.instanceMatrix.needsUpdate = true;
    }

    // Subtle slow ambient drift on neural star arcs
    if (neuralArcsGroup.visible) {
      neuralArcsGroup.rotation.y = elapsed * 0.06;
    }
  };

  return {
    root,
    cortexMaterials,
    motorCortexGroup,
    motorCortexMat,
    internalCapsuleGroup,
    thalamusGroup,
    basalGangliaGroup,
    substantiaNigraGroup,
    redNucleusGroup,
    reticularGroup,
    vestibularGroup,
    tectumGroup,
    cerebellumGroup,
    brainstemGroup,
    spinalCordGroup,
    lowerMotorGroup,
    neuralArcsGroup,
    impulseArrowsGroup,
    tracts,
    interactiveMeshes,
    highlightMaterials,
    baseEmissive,
    disposables,
    updateParticles,
  };
}

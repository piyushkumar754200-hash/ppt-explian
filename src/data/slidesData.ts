export type StructureId =
  | 'motor_cortex'
  | 'internal_capsule'
  | 'cerebrum'
  | 'cerebellum'
  | 'thalamus'
  | 'basal_ganglia'
  | 'substantia_nigra'
  | 'red_nucleus'
  | 'reticular_formation'
  | 'vestibular_nuclei'
  | 'superior_colliculus'
  | 'brainstem'
  | 'medullary_pyramids'
  | 'decussation'
  | 'spinal_cord'
  | 'lower_motor_neuron'
  | 'corticospinal_tract'
  | 'corticobulbar_tract'
  | 'rubrospinal_tract'
  | 'reticulospinal_tract'
  | 'vestibulospinal_tract'
  | 'tectospinal_tract';

export interface AnatomyInfo {
  id: StructureId;
  name: string;
  system: 'Pyramidal' | 'Extrapyramidal' | 'Shared CNS';
  color: string;
  shortRole: string;
}

export const ANATOMY_INFO: Record<StructureId, AnatomyInfo> = {
  motor_cortex: {
    id: 'motor_cortex',
    name: 'Primary Motor Cortex',
    system: 'Pyramidal',
    color: '#22d3ee',
    shortRole: 'Precentral gyrus strip where conscious commands for voluntary movement begin.',
  },
  internal_capsule: {
    id: 'internal_capsule',
    name: 'Internal Capsule',
    system: 'Pyramidal',
    color: '#38bdf8',
    shortRole: 'Dense V-shaped white-matter funnel carrying descending motor fibers deep inside the brain.',
  },
  cerebrum: {
    id: 'cerebrum',
    name: 'Cerebral Hemispheres',
    system: 'Shared CNS',
    color: '#94a3b8',
    shortRole: 'Outer wrinkled cortex responsible for planning, sensory processing, and voluntary control.',
  },
  cerebellum: {
    id: 'cerebellum',
    name: 'Cerebellum',
    system: 'Extrapyramidal',
    color: '#818cf8',
    shortRole: 'Fine-tunes balance, timing, and error correction so movements stay smooth and accurate.',
  },
  thalamus: {
    id: 'thalamus',
    name: 'Thalamus',
    system: 'Shared CNS',
    color: '#6366f1',
    shortRole: 'Central relay hub passing motor feedback between the basal ganglia, cerebellum, and cortex.',
  },
  basal_ganglia: {
    id: 'basal_ganglia',
    name: 'Basal Ganglia',
    system: 'Extrapyramidal',
    color: '#a855f7',
    shortRole: 'Deep nuclei (caudate, putamen, globus pallidus) that initiate, scale, and smooth automatic movements.',
  },
  substantia_nigra: {
    id: 'substantia_nigra',
    name: 'Substantia Nigra',
    system: 'Extrapyramidal',
    color: '#c084fc',
    shortRole: 'Midbrain nucleus producing dopamine to modulate basal ganglia loops and ease movement initiation.',
  },
  red_nucleus: {
    id: 'red_nucleus',
    name: 'Red Nucleus',
    system: 'Extrapyramidal',
    color: '#f59e0b',
    shortRole: 'Midbrain structure regulating upper-limb flexor tone and coarse arm coordination.',
  },
  reticular_formation: {
    id: 'reticular_formation',
    name: 'Reticular Formation',
    system: 'Extrapyramidal',
    color: '#10b981',
    shortRole: 'Brainstem core network managing posture, gait rhythm, and baseline muscle tone.',
  },
  vestibular_nuclei: {
    id: 'vestibular_nuclei',
    name: 'Vestibular Nuclei',
    system: 'Extrapyramidal',
    color: '#c084fc',
    shortRole: 'Balance centers processing inner-ear head signals to trigger antigravity extensor reflexes.',
  },
  superior_colliculus: {
    id: 'superior_colliculus',
    name: 'Superior Colliculus (Tectum)',
    system: 'Extrapyramidal',
    color: '#ec4899',
    shortRole: 'Midbrain visual-spatial center that coordinates rapid head and neck turning reflexes.',
  },
  brainstem: {
    id: 'brainstem',
    name: 'Brainstem',
    system: 'Shared CNS',
    color: '#64748b',
    shortRole: 'Midbrain, pons, and medulla — the vital highway linking brain motor commands to the spinal cord.',
  },
  medullary_pyramids: {
    id: 'medullary_pyramids',
    name: 'Medullary Pyramids',
    system: 'Pyramidal',
    color: '#06b6d4',
    shortRole: 'Two pyramid-shaped anterior ridges on the medulla containing corticospinal tract fibers.',
  },
  decussation: {
    id: 'decussation',
    name: 'Pyramidal Decussation',
    system: 'Pyramidal',
    color: '#67e8f9',
    shortRole: 'Lower-medulla crossing point where ~85–90% of fibers cross to control the opposite side of the body.',
  },
  spinal_cord: {
    id: 'spinal_cord',
    name: 'Spinal Cord',
    system: 'Shared CNS',
    color: '#38bdf8',
    shortRole: 'Carries descending motor tracts down to spinal segments where lower motor neurons exit.',
  },
  lower_motor_neuron: {
    id: 'lower_motor_neuron',
    name: 'Lower Motor Neuron & Muscle',
    system: 'Pyramidal',
    color: '#22d3ee',
    shortRole: 'Final common pathway carrying electrical signals out of the spinal cord to contract skeletal muscle.',
  },
  corticospinal_tract: {
    id: 'corticospinal_tract',
    name: 'Corticospinal Tract',
    system: 'Pyramidal',
    color: '#22d3ee',
    shortRole: 'Main voluntary pathway from cortex to spinal cord for skilled limb, hand, and finger movements.',
  },
  corticobulbar_tract: {
    id: 'corticobulbar_tract',
    name: 'Corticobulbar Tract',
    system: 'Pyramidal',
    color: '#60a5fa',
    shortRole: 'Direct cortical pathway to brainstem cranial nerve nuclei controlling face, jaw, tongue, and speech.',
  },
  rubrospinal_tract: {
    id: 'rubrospinal_tract',
    name: 'Rubrospinal Tract',
    system: 'Extrapyramidal',
    color: '#f59e0b',
    shortRole: 'Crossed pathway from the red nucleus supporting upper-limb flexor tone and gross arm movement.',
  },
  reticulospinal_tract: {
    id: 'reticulospinal_tract',
    name: 'Reticulospinal Tract',
    system: 'Extrapyramidal',
    color: '#10b981',
    shortRole: 'Controls automatic posture adjustments, breathing rhythm support, and muscle stiffness modulation.',
  },
  vestibulospinal_tract: {
    id: 'vestibulospinal_tract',
    name: 'Vestibulospinal Tract',
    system: 'Extrapyramidal',
    color: '#a855f7',
    shortRole: 'Activates antigravity extensor muscles in legs and trunk to keep you upright and balanced.',
  },
  tectospinal_tract: {
    id: 'tectospinal_tract',
    name: 'Tectospinal Tract',
    system: 'Extrapyramidal',
    color: '#ec4899',
    shortRole: 'Guides reflex head and neck orientation toward sudden sights, flashes, or sounds.',
  },
};

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  autoRotate?: boolean;
}

export interface SceneVisualState {
  brainOpacity: number;
  showMotorCortex: boolean;
  showPyramidal: boolean;
  showCorticobulbar: boolean;
  showRubrospinal: boolean;
  showReticulospinal: boolean;
  showVestibulospinal: boolean;
  showTectospinal: boolean;
  showBasalGanglia: boolean;
  showRedNucleus: boolean;
  showReticular: boolean;
  showVestibular: boolean;
  showSubstantiaNigra: boolean;
  showTectum: boolean;
  showInternalCapsule: boolean;
  showThalamus: boolean;
  showCerebellum: boolean;
  showSpinalCord: boolean;
  showLowerMotor: boolean;
  showNeuralArcs: boolean;
  showImpulseArrows: boolean;
  highlightStructure?: StructureId | null;
  impulseSpeed: number;
}

export type SlideLayout =
  | 'hero-left'
  | 'panel-left'
  | 'panel-right'
  | 'wide-overlay'
  | 'center-hero';

export interface SlideConfig {
  id: number;
  title: string;
  section: string;
  shortLabel: string;
  layout: SlideLayout;
  camera: CameraPreset;
  scene: SceneVisualState;
}

const DEFAULT_BASE_SCENE: SceneVisualState = {
  brainOpacity: 0.28,
  showMotorCortex: true,
  showPyramidal: true,
  showCorticobulbar: true,
  showRubrospinal: false,
  showReticulospinal: false,
  showVestibulospinal: false,
  showTectospinal: false,
  showBasalGanglia: true,
  showRedNucleus: false,
  showReticular: false,
  showVestibular: false,
  showSubstantiaNigra: false,
  showTectum: false,
  showInternalCapsule: true,
  showThalamus: true,
  showCerebellum: true,
  showSpinalCord: true,
  showLowerMotor: false,
  showNeuralArcs: false,
  showImpulseArrows: false,
  highlightStructure: null,
  impulseSpeed: 0.22,
};

export const SLIDES: SlideConfig[] = [
  {
    id: 1,
    title: 'Pyramidal & Extrapyramidal Systems',
    section: 'Introduction',
    shortLabel: 'Title',
    layout: 'hero-left',
    camera: { position: [5.4, 2.2, 6.2], target: [-0.8, 0.45, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.46,
      showRubrospinal: true,
      showVestibulospinal: true,
      showReticulospinal: true,
      showNeuralArcs: true,
      showSpinalCord: true,
      highlightStructure: 'motor_cortex',
      impulseSpeed: 0.24,
    },
  },
  {
    id: 2,
    title: 'Introduction to the Motor System',
    section: 'Overview',
    shortLabel: 'Introduction',
    layout: 'panel-left',
    camera: { position: [4.8, 1.4, 6.8], target: [-1.1, -0.35, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.34,
      showPyramidal: true,
      showCorticobulbar: true,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showLowerMotor: true,
      impulseSpeed: 0.22,
    },
  },
  {
    id: 3,
    title: 'Classification of the Motor System',
    section: 'Overview',
    shortLabel: 'Classification',
    layout: 'panel-left',
    camera: { position: [3.6, 1.0, 8.2], target: [-1.2, -0.6, 0], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.22,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showTectospinal: true,
      showRedNucleus: true,
      showReticular: true,
      showVestibular: true,
      showSubstantiaNigra: true,
      showTectum: true,
      impulseSpeed: 0.25,
    },
  },
  {
    id: 4,
    title: 'The Pyramidal System',
    section: 'Pyramidal System',
    shortLabel: 'Pyramidal Overview',
    layout: 'panel-left',
    camera: { position: [4.1, 1.8, 5.8], target: [-0.85, 0.2, 0.1], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.32,
      showBasalGanglia: false,
      showPyramidal: true,
      showCorticobulbar: true,
      showInternalCapsule: true,
      showImpulseArrows: true,
      highlightStructure: 'corticospinal_tract',
      impulseSpeed: 0.3,
    },
  },
  {
    id: 5,
    title: 'Components of the Pyramidal System',
    section: 'Pyramidal System',
    shortLabel: 'Components',
    layout: 'panel-left',
    camera: { position: [3.2, 1.2, 6.2], target: [-1.1, 0.2, 0.1], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.24,
      showBasalGanglia: false,
      showPyramidal: true,
      showCorticobulbar: true,
      showInternalCapsule: true,
      showImpulseArrows: true,
      highlightStructure: 'corticobulbar_tract',
      impulseSpeed: 0.28,
    },
  },
  {
    id: 6,
    title: 'Pathway of the Pyramidal System',
    section: 'Pyramidal System',
    shortLabel: '8-Step Pathway',
    layout: 'panel-left',
    camera: { position: [2.8, -0.4, 7.6], target: [-0.95, -0.75, 0.1], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.2,
      showBasalGanglia: false,
      showThalamus: false,
      showPyramidal: true,
      showCorticobulbar: true,
      showInternalCapsule: true,
      showLowerMotor: true,
      showImpulseArrows: true,
      impulseSpeed: 0.34,
    },
  },
  {
    id: 7,
    title: 'Functions of the Pyramidal System',
    section: 'Pyramidal System',
    shortLabel: 'Functions',
    layout: 'panel-left',
    camera: { position: [5.0, 2.8, 4.6], target: [-0.9, 1.15, 0.25], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.56,
      showBasalGanglia: false,
      showMotorCortex: true,
      showPyramidal: true,
      showCorticobulbar: true,
      showLowerMotor: true,
      highlightStructure: 'motor_cortex',
      impulseSpeed: 0.26,
    },
  },
  {
    id: 8,
    title: 'The Extrapyramidal System',
    section: 'Extrapyramidal System',
    shortLabel: 'Extrapyramidal Overview',
    layout: 'panel-right',
    camera: { position: [-4.4, 1.1, 6.2], target: [1.1, 0.0, -0.1], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.2,
      showMotorCortex: false,
      showPyramidal: false,
      showCorticobulbar: false,
      showInternalCapsule: false,
      showBasalGanglia: true,
      showRedNucleus: true,
      showReticular: true,
      showVestibular: true,
      showSubstantiaNigra: true,
      showTectum: true,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showTectospinal: true,
      highlightStructure: 'basal_ganglia',
      impulseSpeed: 0.24,
    },
  },
  {
    id: 9,
    title: 'Components of the Extrapyramidal System',
    section: 'Extrapyramidal System',
    shortLabel: 'Key Structures',
    layout: 'panel-left',
    camera: { position: [2.6, 0.75, 4.2], target: [-0.7, 0.35, 0.0], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.14,
      showMotorCortex: false,
      showPyramidal: false,
      showCorticobulbar: false,
      showInternalCapsule: false,
      showBasalGanglia: true,
      showRedNucleus: true,
      showReticular: true,
      showVestibular: true,
      showSubstantiaNigra: true,
      showTectum: true,
      showThalamus: true,
      showRubrospinal: false,
      showReticulospinal: false,
      showVestibulospinal: false,
      showTectospinal: false,
      impulseSpeed: 0.18,
    },
  },
  {
    id: 10,
    title: 'Pathways of the Extrapyramidal System',
    section: 'Extrapyramidal System',
    shortLabel: '4 Descending Tracts',
    layout: 'panel-left',
    camera: { position: [2.4, -0.7, 7.6], target: [-1.05, -1.25, 0.0], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.15,
      showMotorCortex: false,
      showPyramidal: false,
      showCorticobulbar: false,
      showInternalCapsule: false,
      showBasalGanglia: true,
      showRedNucleus: true,
      showReticular: true,
      showVestibular: true,
      showSubstantiaNigra: true,
      showTectum: true,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showTectospinal: true,
      showImpulseArrows: false,
      impulseSpeed: 0.28,
    },
  },
  {
    id: 11,
    title: 'Functions of the Extrapyramidal System',
    section: 'Extrapyramidal System',
    shortLabel: 'Functions',
    layout: 'panel-right',
    camera: { position: [-4.6, 0.9, 6.4], target: [1.15, -0.35, -0.25], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.26,
      showMotorCortex: false,
      showPyramidal: false,
      showCorticobulbar: false,
      showInternalCapsule: false,
      showBasalGanglia: true,
      showRedNucleus: true,
      showReticular: true,
      showVestibular: true,
      showSubstantiaNigra: true,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showTectospinal: true,
      showCerebellum: true,
      impulseSpeed: 0.22,
    },
  },
  {
    id: 12,
    title: 'Pyramidal vs. Extrapyramidal Systems',
    section: 'Comparison',
    shortLabel: 'Comparison Table',
    layout: 'wide-overlay',
    camera: { position: [0.0, 0.6, 8.8], target: [0, -0.25, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.16,
      showRubrospinal: true,
      showVestibulospinal: true,
      showReticulospinal: true,
      showBasalGanglia: true,
      showSubstantiaNigra: true,
      impulseSpeed: 0.18,
    },
  },
  {
    id: 13,
    title: 'Clinical Importance',
    section: 'Clinical Relevance',
    shortLabel: 'Clinical Importance',
    layout: 'wide-overlay',
    camera: { position: [4.5, 1.3, 7.6], target: [0, -0.3, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.16,
      showSubstantiaNigra: true,
      showRedNucleus: true,
      showBasalGanglia: true,
      showRubrospinal: true,
      showVestibulospinal: true,
      impulseSpeed: 0.16,
    },
  },
  {
    id: 14,
    title: 'Related Neurological Disorders',
    section: 'Clinical Relevance',
    shortLabel: 'Related Disorders',
    layout: 'wide-overlay',
    camera: { position: [-3.5, 1.6, 8.4], target: [0, 0.1, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.15,
      showSubstantiaNigra: true,
      showBasalGanglia: true,
      showNeuralArcs: true,
      impulseSpeed: 0.12,
    },
  },
  {
    id: 15,
    title: 'Real-Life Examples',
    section: 'Integration',
    shortLabel: 'Real-Life Examples',
    layout: 'panel-left',
    camera: { position: [4.6, 1.1, 7.2], target: [-1.15, -0.35, 0], autoRotate: false },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.28,
      showBasalGanglia: true,
      showSubstantiaNigra: true,
      showRedNucleus: true,
      showVestibular: true,
      showReticular: true,
      showRubrospinal: true,
      showReticulospinal: true,
      showVestibulospinal: true,
      showTectospinal: true,
      showLowerMotor: true,
      impulseSpeed: 0.26,
    },
  },
  {
    id: 16,
    title: 'Summary Mind Map',
    section: 'Wrap-Up',
    shortLabel: 'Summary',
    layout: 'wide-overlay',
    camera: { position: [0.2, 0.9, 9.0], target: [0, 0.1, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.16,
      showRubrospinal: true,
      showVestibulospinal: true,
      showReticulospinal: true,
      showTectospinal: true,
      showNeuralArcs: true,
      impulseSpeed: 0.2,
    },
  },
  {
    id: 17,
    title: 'Knowledge Check',
    section: 'Wrap-Up',
    shortLabel: 'Quiz',
    layout: 'wide-overlay',
    camera: { position: [4.2, 1.4, 8.6], target: [0, 0.2, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.16,
      showNeuralArcs: true,
      impulseSpeed: 0.14,
    },
  },
  {
    id: 18,
    title: 'Thank You',
    section: 'Wrap-Up',
    shortLabel: 'Thank You',
    layout: 'center-hero',
    camera: { position: [4.6, 1.8, 6.2], target: [0, 0.35, 0], autoRotate: true },
    scene: {
      ...DEFAULT_BASE_SCENE,
      brainOpacity: 0.5,
      showRubrospinal: true,
      showVestibulospinal: true,
      showReticulospinal: true,
      showTectospinal: true,
      showBasalGanglia: true,
      showSubstantiaNigra: true,
      showNeuralArcs: true,
      impulseSpeed: 0.26,
    },
  },
];

export interface PyramidalStep {
  step: number;
  label: string;
  subtitle: string;
  structureId: StructureId;
  camera: CameraPreset;
}

export const PYRAMIDAL_PATHWAY_STEPS: PyramidalStep[] = [
  {
    step: 1,
    label: 'Primary Motor Cortex',
    subtitle: 'Upper motor neurons in the precentral gyrus fire the voluntary command.',
    structureId: 'motor_cortex',
    camera: { position: [3.4, 3.2, 3.6], target: [-0.35, 1.65, 0.25] },
  },
  {
    step: 2,
    label: 'Internal Capsule',
    subtitle: 'Fibers funnel tightly together between the thalamus and basal ganglia.',
    structureId: 'internal_capsule',
    camera: { position: [2.8, 1.6, 3.9], target: [-0.45, 0.95, 0.15] },
  },
  {
    step: 3,
    label: 'Brainstem (Midbrain & Pons)',
    subtitle: 'Tract descends through cerebral peduncles and anterior pons; corticobulbar fibers split off here.',
    structureId: 'brainstem',
    camera: { position: [2.5, 0.4, 3.8], target: [-0.35, -0.2, 0.1] },
  },
  {
    step: 4,
    label: 'Medullary Pyramids',
    subtitle: 'Dense fiber bundles form two pyramid-shaped ridges on the front of the medulla.',
    structureId: 'medullary_pyramids',
    camera: { position: [1.8, -0.7, 3.2], target: [-0.35, -1.15, 0.18] },
  },
  {
    step: 5,
    label: 'Pyramidal Decussation',
    subtitle: 'About 85–90% of fibers cross the midline to the opposite side (contralateral control).',
    structureId: 'decussation',
    camera: { position: [1.2, -1.25, 3.1], target: [-0.35, -1.52, 0.12] },
  },
  {
    step: 6,
    label: 'Spinal Cord',
    subtitle: 'Crossed fibers travel down the lateral corticospinal tract inside the spinal white matter.',
    structureId: 'spinal_cord',
    camera: { position: [2.6, -2.3, 4.6], target: [-0.55, -2.6, 0.05] },
  },
  {
    step: 7,
    label: 'Lower Motor Neurons',
    subtitle: 'Upper neurons synapse in the anterior horn of spinal gray matter onto outgoing motor neurons.',
    structureId: 'lower_motor_neuron',
    camera: { position: [2.8, -2.8, 4.0], target: [0.35, -3.15, 0.05] },
  },
  {
    step: 8,
    label: 'Skeletal Muscles',
    subtitle: 'Action potentials reach the neuromuscular junction, triggering precise muscle contraction.',
    structureId: 'lower_motor_neuron',
    camera: { position: [3.2, -2.7, 4.8], target: [0.6, -3.15, 0.08] },
  },
];

export interface ExtrapyramidalComponentInfo {
  id: StructureId;
  name: string;
  color: string;
  location: string;
  role: string;
  keyFact: string;
  camera: CameraPreset;
}

export const EXTRAPYRAMIDAL_COMPONENTS: ExtrapyramidalComponentInfo[] = [
  {
    id: 'basal_ganglia',
    name: 'Basal Ganglia',
    color: '#a855f7',
    location: 'Deep cerebral hemispheres',
    role: 'Selects desired movements, inhibits unwanted ones, and scales movement amplitude.',
    keyFact: 'Acts like a smart gatekeeper before commands leave the cortex.',
    camera: { position: [2.4, 1.3, 3.8], target: [-0.25, 0.85, 0.15] },
  },
  {
    id: 'substantia_nigra',
    name: 'Substantia Nigra',
    color: '#c084fc',
    location: 'Ventral midbrain',
    role: 'Supplies dopamine to the basal ganglia so movements begin smoothly and effortlessly.',
    keyFact: 'Loss of these dopamine neurons causes Parkinson’s disease.',
    camera: { position: [2.1, 0.45, 3.1], target: [-0.2, 0.18, 0.08] },
  },
  {
    id: 'red_nucleus',
    name: 'Red Nucleus',
    color: '#f59e0b',
    location: 'Midbrain tegmentum',
    role: 'Gives rise to the rubrospinal tract, supporting upper-limb flexor tone and gross reaching.',
    keyFact: 'Gets its name from its rich iron-containing pinkish appearance.',
    camera: { position: [-2.0, 0.55, 3.0], target: [0.15, 0.22, -0.05] },
  },
  {
    id: 'reticular_formation',
    name: 'Reticular Formation',
    color: '#10b981',
    location: 'Core of midbrain, pons & medulla',
    role: 'Coordinates automatic posture, steady walking rhythms, and baseline muscle stiffness.',
    keyFact: 'Contains separate pontine (facilitatory) and medullary (inhibitory) centers.',
    camera: { position: [2.4, -0.45, 3.6], target: [-0.2, -0.65, -0.18] },
  },
  {
    id: 'vestibular_nuclei',
    name: 'Vestibular Nuclei',
    color: '#818cf8',
    location: 'Lateral pontomedullary junction',
    role: 'Processes inner-ear balance signals to activate antigravity muscles and keep you upright.',
    keyFact: 'Reacts in milliseconds if you trip or tilt your head.',
    camera: { position: [-2.4, -0.7, 3.5], target: [0.15, -0.92, -0.25] },
  },
];

export const DISORDER_IMAGES = {
  stroke: '/src/assets/images/disorder_stroke_pathway_1797699597563.jpg',
  parkinsons: '/src/assets/images/disorder_parkinsons_nigra_1797699598075.jpg',
  movement: '/src/assets/images/disorder_movement_coordination_1797699598510.jpg',
  spasticity: '/src/assets/images/disorder_spasticity_arc_1797699596284.jpg',
} as const;

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Where do most fibers of the lateral corticospinal (pyramidal) tract cross to the opposite side?',
    options: [
      'Internal capsule',
      'Pyramidal decussation in the medulla',
      'Superior colliculus',
      'Cerebellar cortex',
    ],
    correctIndex: 1,
    explanation:
      'Around 85–90% of corticospinal fibers cross the midline at the pyramidal decussation in the lower medulla, explaining why each brain hemisphere controls the opposite side of the body.',
  },
  {
    id: 2,
    question: 'Which two tracts together make up the Pyramidal System?',
    options: [
      'Rubrospinal and Vestibulospinal',
      'Reticulospinal and Tectospinal',
      'Corticospinal and Corticobulbar',
      'Spinothalamic and Dorsal Column',
    ],
    correctIndex: 2,
    explanation:
      'The pyramidal system consists of the corticospinal tract (to spinal cord limb/trunk muscles) and the corticobulbar tract (to cranial nerve nuclei for face, jaw, and speech).',
  },
  {
    id: 3,
    question: 'Which extrapyramidal structure loses dopamine-producing neurons in Parkinson’s disease?',
    options: [
      'Substantia nigra',
      'Primary motor cortex',
      'Vestibular nuclei',
      'Anterior horn of the spinal cord',
    ],
    correctIndex: 0,
    explanation:
      'Degeneration of dopamine-producing neurons in the substantia nigra disrupts basal ganglia motor loops, leading to tremor, stiffness (rigidity), and slowness of movement.',
  },
  {
    id: 4,
    question: 'Which descending extrapyramidal tract mainly activates antigravity muscles to maintain upright balance?',
    options: [
      'Corticobulbar tract',
      'Vestibulospinal tract',
      'Tectospinal tract',
      'Lateral corticospinal tract',
    ],
    correctIndex: 1,
    explanation:
      'The vestibulospinal tract receives head-position signals from the inner ear and fires antigravity extensor muscles in the trunk and legs to keep you balanced.',
  },
  {
    id: 5,
    question: 'When you write your name with a pen, how do both motor systems work together?',
    options: [
      'Only the pyramidal system works; extrapyramidal turns off',
      'Only the extrapyramidal system moves the fingers',
      'Pyramidal drives precise finger strokes while extrapyramidal stabilizes posture and tone',
      'Neither system is involved in writing',
    ],
    correctIndex: 2,
    explanation:
      'Skilled actions require teamwork: the pyramidal system directs exact finger trajectories, while the extrapyramidal system stabilizes your shoulder, wrist posture, and smooth muscle tone.',
  },
];

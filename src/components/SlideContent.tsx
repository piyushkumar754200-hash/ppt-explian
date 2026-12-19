import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Brain,
  Check,
  Compass,
  Hand,
  HeartPulse,
  PenTool,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  DISORDER_IMAGES,
  EXTRAPYRAMIDAL_COMPONENTS,
  PYRAMIDAL_PATHWAY_STEPS,
  type CameraPreset,
  type SceneVisualState,
  type SlideConfig,
  type StructureId,
} from '../data/slidesData';
import {
  InteractiveQuiz,
  PyramidalComponentsDiagram,
  SummaryMindMap,
} from './SlideVisuals';

interface SlideContentProps {
  slide: SlideConfig;
  onStart: () => void;
  onRestart: () => void;
  onJumpToQuiz: () => void;
  onOverrideScene: (patch: Partial<SceneVisualState> | null, camera?: CameraPreset | null) => void;
}

const EXTRAPYRAMIDAL_TRACTS = [
  {
    key: 'rubrospinal',
    toggleProp: 'showRubrospinal' as const,
    name: 'Rubrospinal Tract',
    color: '#f59e0b',
    origin: 'Red nucleus (midbrain)',
    crossing: 'Crosses immediately in midbrain',
    role: 'Upper-limb flexor tone and coarse arm reaching movements.',
  },
  {
    key: 'reticulospinal',
    toggleProp: 'showReticulospinal' as const,
    name: 'Reticulospinal Tract',
    color: '#10b981',
    origin: 'Reticular formation (pons & medulla)',
    crossing: 'Mostly uncrossed (ipsilateral)',
    role: 'Automatic posture, walking rhythm, and baseline muscle tone.',
  },
  {
    key: 'vestibulospinal',
    toggleProp: 'showVestibulospinal' as const,
    name: 'Vestibulospinal Tract',
    color: '#a855f7',
    origin: 'Vestibular nuclei (pons / medulla)',
    crossing: 'Uncrossed (ipsilateral)',
    role: 'Antigravity leg and trunk extensor activation for balance.',
  },
  {
    key: 'tectospinal',
    toggleProp: 'showTectospinal' as const,
    name: 'Tectospinal Tract',
    color: '#ec4899',
    origin: 'Superior colliculus (midbrain roof)',
    crossing: 'Crosses midline to cervical cord',
    role: 'Reflex head and neck turns toward sudden sights or sounds.',
  },
];

const REAL_LIFE_EXAMPLES = [
  {
    id: 'writing',
    label: 'Writing with a pen',
    icon: PenTool,
    pyramidalPct: 78,
    extraPct: 22,
    pyramidalRole: 'Directs exact fingertip pressure, letter curves, and pen lift timing via the corticospinal tract.',
    extraRole: 'Stabilizes your shoulder, elbow, and wrist posture while keeping grip force smooth and tremor-free.',
  },
  {
    id: 'walking',
    label: 'Walking',
    icon: Activity,
    pyramidalPct: 32,
    extraPct: 68,
    pyramidalRole: 'Initiates your first step, adjusts stride length over obstacles, and lets you intentionally stop or turn.',
    extraRole: 'Drives automatic arm swing, rhythmic leg pacing, and upright torso tone through basal ganglia and reticulospinal loops.',
  },
  {
    id: 'balance',
    label: 'Maintaining balance',
    icon: Compass,
    pyramidalPct: 18,
    extraPct: 82,
    pyramidalRole: 'Provides conscious corrections when stepping onto an uneven surface or catching yourself.',
    extraRole: 'Vestibulospinal and reticulospinal tracts instantly activate antigravity leg and trunk muscles whenever your head tilts.',
  },
  {
    id: 'picking',
    label: 'Picking up an object',
    icon: Hand,
    pyramidalPct: 66,
    extraPct: 34,
    pyramidalRole: 'Shapes individual fingers into a precise pincer grasp tailored to the cup, coin, or key.',
    extraRole: 'Prepares your shoulder stability, smooth arm acceleration, and background muscle tone before your fingers close.',
  },
];

const DISORDERS = [
  {
    title: 'Stroke (Motor Pathway)',
    image: DISORDER_IMAGES.stroke,
    system: 'Pyramidal (UMN)',
    accent: '#f59e0b',
    summary:
      'Blocked blood flow in the motor cortex or internal capsule interrupts descending commands, often causing weakness on the opposite side of the body.',
  },
  {
    title: 'Parkinson’s Disease',
    image: DISORDER_IMAGES.parkinsons,
    system: 'Extrapyramidal',
    accent: '#a855f7',
    summary:
      'Loss of dopamine neurons in the substantia nigra slows basal ganglia circuits, leading to resting tremor, stiffness, and difficulty starting movement.',
  },
  {
    title: 'Movement Disorders',
    image: DISORDER_IMAGES.movement,
    system: 'Extrapyramidal',
    accent: '#22d3ee',
    summary:
      'Disruptions in basal ganglia loops can produce involuntary movements such as dystonia (sustained contractions) or chorea (brief flowing motions).',
  },
  {
    title: 'Spasticity',
    image: DISORDER_IMAGES.spasticity,
    system: 'Pyramidal (UMN)',
    accent: '#60a5fa',
    summary:
      'When inhibitory descending fibers are injured, spinal stretch reflexes become overactive—making muscles feel tight and resistant to fast stretching.',
  },
];

function SlideHeader({ section, title, accent = 'cyan' }: { section: string; title: string; accent?: 'cyan' | 'purple' }) {
  return (
    <div className="mb-4">
      <div
        className={`text-xs font-medium mb-1.5 ${
          accent === 'purple' ? 'text-purple-300' : 'text-cyan-300'
        }`}
      >
        {section}
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}

function DisorderCard({
  item,
}: {
  item: (typeof DISORDERS)[number];
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="neuro-panel-soft rounded-xl overflow-hidden flex flex-col">
      <div className="relative h-32 sm:h-36 bg-gradient-to-br from-slate-900 to-[#060b18] overflow-hidden shrink-0">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Brain className="w-10 h-10 text-cyan-400/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060b18]/90 via-transparent to-transparent" />
      </div>
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
        <div className="text-[11px] font-medium mb-1" style={{ color: item.accent }}>
          {item.system}
        </div>
        <h3 className="text-sm sm:text-base font-semibold text-white mb-1.5">{item.title}</h3>
        <p className="text-xs text-slate-300 leading-relaxed">{item.summary}</p>
      </div>
    </div>
  );
}

export function SlideContent({
  slide,
  onStart,
  onRestart,
  onJumpToQuiz,
  onOverrideScene,
}: SlideContentProps) {
  const [activePathStep, setActivePathStep] = useState(1);
  const [selectedExtraId, setSelectedExtraId] = useState<StructureId>('basal_ganglia');
  const [tractState, setTractState] = useState({
    showRubrospinal: true,
    showReticulospinal: true,
    showVestibulospinal: true,
    showTectospinal: true,
  });
  const [activeExample, setActiveExample] = useState('writing');
  const [classificationHover, setClassificationHover] = useState<'all' | 'pyramidal' | 'extrapyramidal'>('all');

  const containerVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0 },
  };

  // --- SLIDE 1: TITLE SLIDE ---
  if (slide.id === 1) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl"
      >
        <div className="text-xs font-medium text-cyan-300 mb-3 tracking-wide">
          Anatomy &amp; Physiology · Human Nervous System
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
          Pyramidal &amp; Extrapyramidal Systems
        </h1>
        <p className="text-base sm:text-lg text-slate-300/95 leading-relaxed max-w-lg mb-8">
          Explore how the brain plans voluntary precision and balances automatic posture through an interactive 3D journey down the human nervous system.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all cursor-pointer"
          >
            Begin Presentation
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs text-slate-400">
            18 slides · Interactive 3D brain · Self-check quiz
          </span>
        </div>
      </motion.div>
    );
  }

  // --- SLIDE 2: INTRODUCTION ---
  if (slide.id === 2) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Overview" title="Introduction to the Motor System" />
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Every blink, step, and brushstroke happens because the central nervous system turns electrical thoughts into coordinated muscle contraction.
        </p>

        <div className="space-y-4">
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-cyan-300 mb-1">What is voluntary movement?</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Movement you consciously decide to perform—like picking up a glass, speaking a sentence, or typing your name.
            </p>
          </div>
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-blue-300 mb-1">What are motor pathways?</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Bundles of nerve fibers (descending tracts) carrying signals from the brain down through the brainstem and spinal cord to skeletal muscles.
            </p>
          </div>
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-purple-300 mb-1">Why both systems matter together</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The <strong className="text-white">pyramidal system</strong> supplies precision and conscious control, while the <strong className="text-white">extrapyramidal system</strong> supplies posture, balance, and smooth muscle tone. Neither can produce graceful movement alone.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- SLIDE 3: CLASSIFICATION OF MOTOR SYSTEM (Interactive Flowchart) ---
  if (slide.id === 3) {
    const handleHighlight = (mode: 'all' | 'pyramidal' | 'extrapyramidal') => {
      setClassificationHover(mode);
      if (mode === 'pyramidal') {
        onOverrideScene({
          showPyramidal: true,
          showCorticobulbar: true,
          showMotorCortex: true,
          showRubrospinal: false,
          showReticulospinal: false,
          showVestibulospinal: false,
          showTectospinal: false,
          showBasalGanglia: false,
          highlightStructure: 'corticospinal_tract',
        });
      } else if (mode === 'extrapyramidal') {
        onOverrideScene({
          showPyramidal: false,
          showCorticobulbar: false,
          showMotorCortex: false,
          showRubrospinal: true,
          showReticulospinal: true,
          showVestibulospinal: true,
          showTectospinal: true,
          showBasalGanglia: true,
          highlightStructure: 'basal_ganglia',
        });
      } else {
        onOverrideScene(null);
      }
    };

    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Overview" title="Classification of the Motor System" />
        <p className="text-xs sm:text-sm text-slate-300 mb-5">
          Click either branch below to isolate that system live in the 3D nervous system model.
        </p>

        {/* Interactive Flowchart */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => handleHighlight('all')}
            className={`w-full max-w-xs rounded-xl px-4 py-3 text-center transition-all cursor-pointer border ${
              classificationHover === 'all'
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-300/60 text-white'
                : 'bg-slate-900/75 border-slate-700/60 text-slate-200 hover:border-slate-500'
            }`}
          >
            <div className="text-[11px] text-slate-300 mb-0.5">Descending Control</div>
            <div className="font-display text-base font-semibold">Human Motor System</div>
          </button>

          {/* Connecting lines */}
          <svg viewBox="0 0 360 44" className="w-full max-w-md h-10">
            <path d="M180 0 L180 18 L86 18 L86 44" fill="none" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.65" />
            <path d="M180 0 L180 18 L274 18 L274 44" fill="none" stroke="#a855f7" strokeWidth="2" strokeOpacity="0.65" />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
            <button
              type="button"
              onClick={() => handleHighlight('pyramidal')}
              className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                classificationHover === 'pyramidal'
                  ? 'bg-cyan-500/18 border-cyan-400 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900/70 border-slate-700/60 hover:border-cyan-400/60'
              }`}
            >
              <div className="text-[11px] font-medium text-cyan-300 mb-1">Direct Pathway</div>
              <div className="font-display text-base font-semibold text-white mb-2">
                Pyramidal System
              </div>
              <ul className="space-y-1 text-xs text-slate-300">
                <li>• Corticospinal tract</li>
                <li>• Corticobulbar tract</li>
                <li>• Fine voluntary movement</li>
              </ul>
            </button>

            <button
              type="button"
              onClick={() => handleHighlight('extrapyramidal')}
              className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                classificationHover === 'extrapyramidal'
                  ? 'bg-purple-500/18 border-purple-400 shadow-lg shadow-purple-500/10'
                  : 'bg-slate-900/70 border-slate-700/60 hover:border-purple-400/60'
              }`}
            >
              <div className="text-[11px] font-medium text-purple-300 mb-1">Indirect Pathways</div>
              <div className="font-display text-base font-semibold text-white mb-2">
                Extrapyramidal System
              </div>
              <ul className="space-y-1 text-xs text-slate-300">
                <li>• Basal ganglia &amp; midbrain nuclei</li>
                <li>• 4 brainstem descending tracts</li>
                <li>• Posture, tone &amp; balance</li>
              </ul>
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleHighlight('all')}
            className="mt-4 text-xs text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            {classificationHover === 'all' ? 'Showing both systems together' : 'Reset to show both systems'}
          </button>
        </div>
      </div>
    );
  }

  // --- SLIDE 4: PYRAMIDAL SYSTEM ---
  if (slide.id === 4) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Pyramidal System" title="The Pyramidal System" accent="cyan" />
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Named after the pyramid-shaped ridges on the anterior medulla where its fibers pass, the pyramidal system is the brain’s <strong className="text-white">express highway</strong> for conscious, voluntary control.
        </p>

        <div className="space-y-3.5 text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <Target className="w-4 h-4 text-cyan-300 mt-1 shrink-0" />
            <div>
              <strong className="text-white">Definition:</strong> Direct upper motor neuron pathways originating mainly in the primary motor cortex (precentral gyrus).
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Hand className="w-4 h-4 text-cyan-300 mt-1 shrink-0" />
            <div>
              <strong className="text-white">Primary role:</strong> Initiates purposeful movement and fine-tunes precise movements of individual fingers, hands, and facial muscles.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-cyan-300 mt-1 shrink-0" />
            <div>
              <strong className="text-white">Skilled activities:</strong> Essential for writing, playing piano, threading a needle, and clear articulated speech.
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700/50 grid grid-cols-2 gap-4">
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-cyan-300">85–90%</div>
            <div className="text-xs text-slate-400">Fibers cross at medullary decussation</div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-xl font-semibold text-cyan-300">2 Tracts</div>
            <div className="text-xs text-slate-400">Corticospinal &amp; Corticobulbar</div>
          </div>
        </div>
      </div>
    );
  }

  // --- SLIDE 5: COMPONENTS OF PYRAMIDAL SYSTEM ---
  if (slide.id === 5) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Pyramidal System" title="Components of the Pyramidal System" accent="cyan" />

        <div className="grid grid-cols-1 gap-3">
          <button
            type="button"
            onClick={() =>
              onOverrideScene({
                highlightStructure: 'corticospinal_tract',
                showPyramidal: true,
                showCorticobulbar: false,
              })
            }
            className="text-left neuro-panel-soft rounded-xl p-3.5 hover:border-cyan-400/60 transition-colors cursor-pointer"
          >
            <div className="text-xs font-medium text-cyan-300 mb-0.5">Cortex → Spinal Cord</div>
            <div className="text-sm font-semibold text-white">Corticospinal Tract</div>
            <p className="text-xs text-slate-300 mt-1">
              Controls voluntary movements of the limbs, hands, fingers, and trunk. Divided into lateral (crossed) and anterior (uncrossed) bundles.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOverrideScene({
                highlightStructure: 'corticobulbar_tract',
                showPyramidal: false,
                showCorticobulbar: true,
              })
            }
            className="text-left neuro-panel-soft rounded-xl p-3.5 hover:border-blue-400/60 transition-colors cursor-pointer"
          >
            <div className="text-xs font-medium text-blue-300 mb-0.5">Cortex → Brainstem</div>
            <div className="text-sm font-semibold text-white">Corticobulbar Tract</div>
            <p className="text-xs text-slate-300 mt-1">
              Ends on cranial nerve motor nuclei in the brainstem to control facial expressions, jaw chewing, tongue motion, swallowing, and speech.
            </p>
          </button>
        </div>

        <PyramidalComponentsDiagram />
      </div>
    );
  }

  // --- SLIDE 6: 8-STEP PATHWAY OF PYRAMIDAL SYSTEM ---
  if (slide.id === 6) {
    const currentStep = PYRAMIDAL_PATHWAY_STEPS.find((s) => s.step === activePathStep)!;

    const selectStep = (stepNum: number) => {
      setActivePathStep(stepNum);
      const targetStep = PYRAMIDAL_PATHWAY_STEPS.find((s) => s.step === stepNum);
      if (targetStep) {
        onOverrideScene(
          {
            highlightStructure: targetStep.structureId,
            showLowerMotor: stepNum >= 6,
            showImpulseArrows: true,
          },
          targetStep.camera,
        );
      }
    };

    return (
      <div className="neuro-panel rounded-2xl p-5 sm:p-6 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Pyramidal System · Interactive 3D Tour" title="Pathway of the Pyramidal System" accent="cyan" />
        <p className="text-xs text-slate-300 mb-3">
          Select any step to fly the 3D camera directly to that anatomical landmark.
        </p>

        <div className="space-y-1.5">
          {PYRAMIDAL_PATHWAY_STEPS.map((st) => {
            const active = st.step === activePathStep;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => selectStep(st.step)}
                className={`w-full text-left rounded-lg px-3 py-2 flex items-center gap-3 transition-all cursor-pointer border ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400/70 text-white'
                    : 'bg-slate-900/55 border-slate-800/80 text-slate-300 hover:border-slate-600'
                }`}
              >
                <span
                  className={`font-mono tabular-nums text-[11px] font-semibold w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                    active ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {st.step}
                </span>
                <span className="text-xs sm:text-sm font-medium truncate">{st.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 neuro-panel-soft rounded-xl p-3.5 border border-cyan-500/30">
          <div className="text-[11px] font-medium text-cyan-300 mb-1">
            Step {currentStep.step} of 8 · {currentStep.label}
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{currentStep.subtitle}</p>
        </div>
      </div>
    );
  }

  // --- SLIDE 7: FUNCTIONS OF PYRAMIDAL SYSTEM ---
  if (slide.id === 7) {
    const funcs = [
      { title: 'Voluntary movements', desc: 'Starts and stops conscious actions you decide to perform at any instant.' },
      { title: 'Fine motor skills', desc: 'Isolates single-muscle control rather than activating entire limbs at once.' },
      { title: 'Finger & hand precision', desc: 'Dedicates a huge portion of motor cortex area to your thumb, fingers, and face.' },
      { title: 'Skilled activities', desc: 'Drives writing, typing, surgery, musical performance, and detailed craftsmanship.' },
    ];
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Pyramidal System" title="Functions of the Pyramidal System" accent="cyan" />
        <p className="text-sm text-slate-300 mb-5">
          Notice the glowing ridge along the top of the 3D brain—that is the <strong className="text-white">primary motor cortex</strong>, where every skilled command originates.
        </p>

        <div className="grid grid-cols-1 gap-3">
          {funcs.map((f, i) => (
            <div key={f.title} className="neuro-panel-soft rounded-xl p-4 flex items-start gap-3.5">
              <span className="font-mono tabular-nums text-xs font-semibold text-cyan-300 mt-0.5">
                0{i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white mb-0.5">{f.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- SLIDE 8: EXTRAPYRAMIDAL SYSTEM ---
  if (slide.id === 8) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Extrapyramidal System" title="The Extrapyramidal System" accent="purple" />
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Meaning literally “outside the medullary pyramids,” this network acts as your body’s <strong className="text-white">autopilot and stabilizer</strong>—running continuously behind the scenes.
        </p>

        <div className="space-y-3.5 text-sm text-slate-300">
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-purple-300 mb-1">Definition</h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              A network of deep brain nuclei and brainstem pathways that bypass the medullary pyramids to modulate motor output.
            </p>
          </div>
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-purple-300 mb-1">Posture &amp; muscle tone</h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              Keeps just the right tension in your neck, back, and legs so you stay upright against gravity without thinking about it.
            </p>
          </div>
          <div className="neuro-panel-soft rounded-xl p-4">
            <h3 className="text-sm font-semibold text-purple-300 mb-1">Automatic &amp; smooth movement</h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              Coordinates natural arm swing, balance reflexes, head orientation, and smooth transitions between movements.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- SLIDE 9: COMPONENTS OF EXTRAPYRAMIDAL SYSTEM (Interactive 3D Focus) ---
  if (slide.id === 9) {
    const activeComp = EXTRAPYRAMIDAL_COMPONENTS.find((c) => c.id === selectedExtraId)!;

    const handleSelectComp = (comp: (typeof EXTRAPYRAMIDAL_COMPONENTS)[number]) => {
      setSelectedExtraId(comp.id);
      onOverrideScene({ highlightStructure: comp.id }, comp.camera);
    };

    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Extrapyramidal System · Deep Nuclei" title="Key Extrapyramidal Structures" accent="purple" />
        <p className="text-xs text-slate-300 mb-4">
          Select a structure to zoom the 3D camera inside the translucent brain and illuminate it.
        </p>

        <div className="grid grid-cols-1 gap-2 mb-4">
          {EXTRAPYRAMIDAL_COMPONENTS.map((comp) => {
            const active = comp.id === selectedExtraId;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => handleSelectComp(comp)}
                className={`w-full text-left rounded-xl px-3.5 py-2.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-purple-500/18 border-purple-400/70 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: comp.color }}
                  />
                  <span className="text-sm font-medium">{comp.name}</span>
                </div>
                <span className="text-[11px] text-slate-400 truncate hidden sm:inline">
                  {comp.location}
                </span>
              </button>
            );
          })}
        </div>

        <div className="neuro-panel-soft rounded-xl p-4 border border-purple-500/30">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: activeComp.color }}
            />
            <span className="text-sm font-semibold text-white">{activeComp.name}</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed mb-2">{activeComp.role}</p>
          <p className="text-[11px] text-purple-200/90">Key insight: {activeComp.keyFact}</p>
        </div>
      </div>
    );
  }

  // --- SLIDE 10: PATHWAYS OF EXTRAPYRAMIDAL SYSTEM (Color-coded toggles) ---
  if (slide.id === 10) {
    const toggleTract = (prop: keyof typeof tractState) => {
      const next = { ...tractState, [prop]: !tractState[prop] };
      setTractState(next);
      onOverrideScene(next);
    };

    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Extrapyramidal System · 4 Descending Tracts" title="Extrapyramidal Pathways" accent="purple" />
        <p className="text-xs text-slate-300 mb-4">
          Toggle any tract below to show or hide its color-coded nerve impulses in the 3D spinal cord.
        </p>

        <div className="space-y-2.5">
          {EXTRAPYRAMIDAL_TRACTS.map((tr) => {
            const on = tractState[tr.toggleProp];
            return (
              <button
                key={tr.key}
                type="button"
                onClick={() => toggleTract(tr.toggleProp)}
                className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  on
                    ? 'bg-slate-900/80 border-slate-600/80'
                    : 'bg-slate-950/50 border-slate-800/70 opacity-55 hover:opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: tr.color }}
                    />
                    <span className="text-sm font-semibold text-white">{tr.name}</span>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      on ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'border-slate-600 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mb-1">
                  {tr.origin} · {tr.crossing}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{tr.role}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- SLIDE 11: FUNCTIONS OF EXTRAPYRAMIDAL SYSTEM ---
  if (slide.id === 11) {
    const items = [
      { title: 'Maintains posture', desc: 'Continuously aligns head, neck, and spine against gravity.' },
      { title: 'Regulates muscle tone', desc: 'Prevents limbs from feeling either floppy or overly stiff.' },
      { title: 'Automatic movements', desc: 'Drives rhythmic arm swing, blinking, and instinctive reactions.' },
      { title: 'Maintains balance', desc: 'Coordinates inner-ear reflexes when you stand, lean, or turn.' },
      { title: 'Smooth coordination', desc: 'Blends muscle groups so gestures look natural and effortless.' },
    ];
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[74vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Extrapyramidal System" title="Functions of the Extrapyramidal System" accent="purple" />

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={item.title} className="neuro-panel-soft rounded-xl p-3.5 flex items-start gap-3">
              <span className="font-mono tabular-nums text-xs font-semibold text-purple-300 mt-0.5">
                0{idx + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- SLIDE 12: DIFFERENCE BETWEEN BOTH SYSTEMS (Comparison Table) ---
  if (slide.id === 12) {
    const rows = [
      ['Primary Role', 'Directly involved in voluntary movement', 'Modulates and coordinates movement'],
      ['Motor Focus', 'Important for fine motor control', 'Important for posture and muscle tone'],
      ['Main Structures', 'Corticospinal & corticobulbar tracts', 'Basal ganglia circuits & brainstem tracts'],
      ['Movement Type', 'Controls skilled, conscious movements', 'Supports smooth, automatic movements'],
      ['Origin', 'Primary motor cortex (precentral gyrus)', 'Basal ganglia, midbrain & brainstem nuclei'],
      ['Lesion Effect', 'Weakness, spasticity & loss of dexterity', 'Tremor, rigidity, slowness or imbalance'],
    ];
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-8 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Side-by-Side Comparison" title="Pyramidal vs. Extrapyramidal Systems" />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/70">
                <th className="py-3 pr-4 text-xs font-medium text-slate-400">Feature</th>
                <th className="py-3 px-4 text-sm font-semibold text-cyan-300">Pyramidal System</th>
                <th className="py-3 pl-4 text-sm font-semibold text-purple-300">Extrapyramidal System</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs sm:text-sm">
              {rows.map(([feature, pyr, extra]) => (
                <tr key={feature} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 pr-4 font-medium text-slate-400 whitespace-nowrap">{feature}</td>
                  <td className="py-3.5 px-4 text-slate-100">{pyr}</td>
                  <td className="py-3.5 pl-4 text-slate-100">{extra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // --- SLIDE 13: CLINICAL IMPORTANCE ---
  if (slide.id === 13) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-8 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Clinical Relevance" title="Clinical Importance" />
        <p className="text-sm text-slate-300 mb-6 max-w-2xl">
          Doctors tell pyramidal and extrapyramidal injuries apart by checking muscle tone, reflexes, and whether involuntary movements appear at rest.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="neuro-panel-soft rounded-xl p-5 border border-cyan-500/25">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold mb-2">
              <HeartPulse className="w-4 h-4" />
              Pyramidal (Upper Motor Neuron) Signs
            </div>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>• <strong className="text-white">Weakness or paralysis</strong> on the opposite side of the body</li>
              <li>• <strong className="text-white">Spasticity</strong> (velocity-dependent muscle tightness)</li>
              <li>• <strong className="text-white">Hyperreflexia</strong> (overactive deep tendon reflexes)</li>
              <li>• <strong className="text-white">Babinski sign</strong> (big toe bends upward on sole stroke)</li>
              <li>• Loss of fine finger control and speed</li>
            </ul>
          </div>

          <div className="neuro-panel-soft rounded-xl p-5 border border-purple-500/25">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-semibold mb-2">
              <ShieldCheck className="w-4 h-4" />
              Extrapyramidal Disorder Signs
            </div>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>• <strong className="text-white">Rigidity</strong> (uniform stiffness throughout joint motion)</li>
              <li>• <strong className="text-white">Bradykinesia</strong> (slowed movement initiation)</li>
              <li>• <strong className="text-white">Involuntary movements</strong> (resting tremor, dystonia, chorea)</li>
              <li>• <strong className="text-white">Postural instability</strong> and impaired balance reflexes</li>
              <li>• Muscle strength and tendon reflexes often stay normal</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // --- SLIDE 14: RELATED DISORDERS (With 4 generated medical illustrations) ---
  if (slide.id === 14) {
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Clinical Relevance" title="Related Neurological Disorders" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
          {DISORDERS.map((item) => (
            <DisorderCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    );
  }

  // --- SLIDE 15: REAL-LIFE EXAMPLES ---
  if (slide.id === 15) {
    const active = REAL_LIFE_EXAMPLES.find((e) => e.id === activeExample)!;
    return (
      <div className="neuro-panel rounded-2xl p-6 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Integration in Everyday Life" title="Real-Life Examples" />
        <p className="text-xs sm:text-sm text-slate-300 mb-4">
          Every action blends both systems. Pick an everyday task to compare how each contributes.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-5">
          {REAL_LIFE_EXAMPLES.map((ex) => {
            const Icon = ex.icon;
            const selected = ex.id === activeExample;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setActiveExample(ex.id)}
                className={`rounded-xl p-3 text-left border transition-all cursor-pointer flex items-center gap-2.5 ${
                  selected
                    ? 'bg-cyan-500/20 border-cyan-400/70 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${selected ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span className="text-xs font-medium leading-tight">{ex.label}</span>
              </button>
            );
          })}
        </div>

        <div className="neuro-panel-soft rounded-xl p-4 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-cyan-300 font-medium">Pyramidal System Contribution</span>
              <span className="font-mono tabular-nums text-white">{active.pyramidalPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mb-1.5">
              <motion.div
                key={`p-${active.id}`}
                initial={{ width: 0 }}
                animate={{ width: `${active.pyramidalPct}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-cyan-400"
              />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{active.pyramidalRole}</p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-purple-300 font-medium">Extrapyramidal System Contribution</span>
              <span className="font-mono tabular-nums text-white">{active.extraPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mb-1.5">
              <motion.div
                key={`e-${active.id}`}
                initial={{ width: 0 }}
                animate={{ width: `${active.extraPct}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-purple-400"
              />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{active.extraRole}</p>
          </div>
        </div>
      </div>
    );
  }

  // --- SLIDE 16: SUMMARY MIND MAP ---
  if (slide.id === 16) {
    return (
      <div className="neuro-panel rounded-2xl p-5 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Wrap-Up" title="Summary Mind Map" />
        <SummaryMindMap />
      </div>
    );
  }

  // --- SLIDE 17: QUIZ / KNOWLEDGE CHECK ---
  if (slide.id === 17) {
    return (
      <div className="neuro-panel rounded-2xl p-5 sm:p-7 max-h-[76vh] overflow-y-auto neuro-scroll">
        <SlideHeader section="Wrap-Up · Interactive Self-Check" title="Quiz / Knowledge Check" />
        <InteractiveQuiz />
      </div>
    );
  }

  // --- SLIDE 18: THANK YOU ---
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center max-w-xl mx-auto neuro-panel rounded-3xl p-8 sm:p-10"
    >
      <div className="text-xs font-medium text-cyan-300 mb-3">
        Pyramidal &amp; Extrapyramidal Systems
      </div>
      <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
        Thank You!
      </h2>
      <p className="text-lg text-slate-300 mb-8">Any Questions?</p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Restart Presentation
        </button>
        <button
          type="button"
          onClick={onJumpToQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-600/70 text-slate-100 text-sm font-medium hover:border-cyan-400/60 transition-colors cursor-pointer"
        >
          Review Quiz
        </button>
      </div>
    </motion.div>
  );
}

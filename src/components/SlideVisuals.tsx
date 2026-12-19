import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/slidesData';

/** Slide 5: Animated SVG diagram showing Corticospinal vs Corticobulbar pathways */
export function PyramidalComponentsDiagram() {
  return (
    <div className="neuro-panel-soft rounded-xl p-4 mt-4">
      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
        <span>Anatomical Pathway Comparison</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-cyan-300">
            <span className="w-2.5 h-0.5 bg-cyan-400 rounded-full" />
            Corticospinal
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-300">
            <span className="w-2.5 h-0.5 bg-blue-400 rounded-full" />
            Corticobulbar
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 460 225"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram comparing the corticospinal tract to spinal cord and corticobulbar tract to brainstem cranial nerves"
      >
        <defs>
          <linearGradient id="cstGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="cbtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Simplified CNS silhouette */}
        <path
          d="M115 26 C155 12, 235 12, 275 26 C305 38, 312 66, 285 84 C260 98, 230 98, 224 114 L224 156 L218 212 L172 212 L166 156 L166 114 C160 98, 130 98, 105 84 C78 66, 85 38, 115 26 Z"
          fill="rgba(30, 58, 95, 0.28)"
          stroke="rgba(148, 163, 184, 0.26)"
          strokeWidth="1.2"
        />

        {/* Cortical origin arcs */}
        <text x="195" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">
          Primary Motor Cortex
        </text>

        {/* Level guides */}
        <line x1="65" y1="86" x2="318" y2="86" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 4" />
        <text x="326" y="89" fill="#94a3b8" fontSize="9.5">Internal Capsule</text>

        <line x1="65" y1="126" x2="318" y2="126" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 4" />
        <text x="326" y="129" fill="#94a3b8" fontSize="9.5">Brainstem (Cranial Nuclei)</text>

        <line x1="65" y1="164" x2="318" y2="164" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 4" />
        <text x="326" y="167" fill="#67e8f9" fontSize="9.5">Pyramidal Decussation</text>

        <line x1="65" y1="202" x2="318" y2="202" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 4" />
        <text x="326" y="205" fill="#94a3b8" fontSize="9.5">Spinal Cord → Limbs</text>

        {/* Corticospinal path (crosses at medulla!) */}
        <motion.path
          d="M150 44 C150 66, 174 78, 178 100 L180 144 C180 156, 206 160, 206 174 L206 206"
          fill="none"
          stroke="url(#cstGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <motion.circle r="3.6" fill="#e0f2fe">
          <animateMotion
            dur="2.8s"
            repeatCount="indefinite"
            path="M150 44 C150 66, 174 78, 178 100 L180 144 C180 156, 206 160, 206 174 L206 206"
          />
        </motion.circle>

        {/* Mirror corticospinal */}
        <motion.path
          d="M240 44 C240 66, 216 78, 212 100 L210 144 C210 156, 184 160, 184 174 L184 206"
          fill="none"
          stroke="url(#cstGrad)"
          strokeWidth="2.2"
          strokeOpacity="0.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.15, ease: 'easeOut' }}
        />

        {/* Corticobulbar path (terminates in brainstem cranial nerve nuclei!) */}
        <motion.path
          d="M126 54 C140 72, 162 84, 170 104 L186 125"
          fill="none"
          stroke="url(#cbtGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M264 54 C250 72, 228 84, 220 104 L204 125"
          fill="none"
          stroke="url(#cbtGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }}
        />
        <circle cx="186" cy="125" r="4" fill="#60a5fa" />
        <circle cx="204" cy="125" r="4" fill="#60a5fa" />
        <motion.circle r="3" fill="#dbeafe">
          <animateMotion
            dur="2.1s"
            repeatCount="indefinite"
            path="M126 54 C140 72, 162 84, 170 104 L186 125"
          />
        </motion.circle>

        {/* Left-side annotation */}
        <text x="20" y="130" fill="#93c5fd" fontSize="9.5" fontWeight="500">Face, jaw,</text>
        <text x="20" y="142" fill="#93c5fd" fontSize="9.5" fontWeight="500">tongue &amp; speech</text>
        <line x1="94" y1="132" x2="180" y2="126" stroke="rgba(96,165,250,0.45)" strokeWidth="1" />

        {/* Cortical origin nodes */}
        <circle cx="150" cy="44" r="4.5" fill="#22d3ee" />
        <circle cx="240" cy="44" r="4.5" fill="#22d3ee" />
        <circle cx="126" cy="54" r="4" fill="#60a5fa" />
        <circle cx="264" cy="54" r="4" fill="#60a5fa" />
      </svg>
    </div>
  );
}

/** Slide 16: Attractive animated Mind Map summarizing the entire topic */
export function SummaryMindMap() {
  const branches = [
    {
      title: 'Pyramidal System',
      color: '#22d3ee',
      angle: -148,
      items: ['Voluntary control', 'Corticospinal tract', 'Corticobulbar tract', 'Fine finger precision'],
      pos: { left: '3%', top: '8%' },
    },
    {
      title: 'Extrapyramidal System',
      color: '#a855f7',
      angle: -32,
      items: ['Posture & balance', 'Basal ganglia loops', 'Muscle tone control', '4 brainstem tracts'],
      pos: { right: '3%', top: '8%' },
    },
    {
      title: 'Key Pathway Stop',
      color: '#38bdf8',
      angle: 148,
      items: ['Primary motor cortex', 'Internal capsule', 'Medullary decussation', 'Contralateral control'],
      pos: { left: '3%', bottom: '6%' },
    },
    {
      title: 'Clinical Impact',
      color: '#10b981',
      angle: 32,
      items: ['Stroke → weakness', 'Parkinson’s → nigra', 'Spasticity vs rigidity', 'Teamwork in daily life'],
      pos: { right: '3%', bottom: '6%' },
    },
  ];

  return (
    <div className="relative w-full h-[380px] sm:h-[420px] neuro-panel-soft rounded-2xl overflow-hidden p-4">
      {/* Connecting glowing SVG splines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 420" preserveAspectRatio="none">
        <motion.path
          d="M 400 210 C 310 210, 260 115, 190 100"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />
        <motion.path
          d="M 400 210 C 490 210, 540 115, 610 100"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2.5"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
        />
        <motion.path
          d="M 400 210 C 310 210, 260 305, 190 320"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        <motion.path
          d="M 400 210 C 490 210, 540 305, 610 320"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        />
      </svg>

      {/* Central Node */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-44 sm:w-52 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-slate-900/95 to-purple-600/20 border border-cyan-400/50 p-4 text-center shadow-2xl"
      >
        <div className="text-[11px] font-medium text-cyan-300 mb-1">Central Concept</div>
        <div className="font-display text-base sm:text-lg font-semibold text-white leading-tight">
          Human Motor System
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          Precision + Posture working together
        </div>
      </motion.div>

      {/* Four Corner Branches */}
      {branches.map((branch, idx) => (
        <motion.div
          key={branch.title}
          initial={{ opacity: 0, y: idx < 2 ? -10 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
          style={branch.pos}
          className="absolute z-10 w-[43%] sm:w-[270px] rounded-xl bg-slate-950/85 border border-slate-700/60 p-3 sm:p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: branch.color }}
            />
            <h4 className="text-xs sm:text-sm font-semibold text-white leading-tight">
              {branch.title}
            </h4>
          </div>
          <ul className="space-y-1 text-[11px] sm:text-xs text-slate-300">
            {branch.items.map((item) => (
              <li key={item} className="flex items-start gap-1.5">
                <span className="text-slate-500 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

/** Slide 17: Interactive 5-Question Quiz with Instant Feedback */
export function InteractiveQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [activeQ, setActiveQ] = useState(0);

  const question = QUIZ_QUESTIONS[activeQ];
  const selected = answers[question.id];
  const isAnswered = selected !== undefined;
  const isCorrect = selected === question.correctIndex;

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );

  const handleReset = () => {
    setAnswers({});
    setActiveQ(0);
  };

  return (
    <div className="neuro-panel-soft rounded-2xl p-5 sm:p-6">
      {/* Top Question Selector Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const qAns = answers[q.id];
            const qCorrect = qAns === q.correctIndex;
            const active = idx === activeQ;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveQ(idx)}
                className={`w-9 h-9 rounded-lg font-mono tabular-nums text-xs font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-cyan-500/25 border-cyan-400 text-white'
                    : qAns === undefined
                      ? 'bg-slate-900/70 border-slate-700/60 text-slate-400 hover:border-slate-500'
                      : qCorrect
                        ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                        : 'bg-rose-500/20 border-rose-400/60 text-rose-300'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-300">
          <span className="font-mono tabular-nums">
            Score: <strong className="text-white">{score}</strong> / {QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </button>
          )}
        </div>
      </div>

      {/* Active Question */}
      <div className="pt-5">
        <div className="text-xs font-medium text-cyan-300 mb-2">
          Question {activeQ + 1} of {QUIZ_QUESTIONS.length}
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug mb-5">
          {question.question}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((opt, idx) => {
            const picked = selected === idx;
            const correctOption = idx === question.correctIndex;

            let btnStyle =
              'bg-slate-900/75 border-slate-700/60 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/80';
            if (isAnswered) {
              if (correctOption) {
                btnStyle = 'bg-emerald-500/18 border-emerald-400/70 text-emerald-100';
              } else if (picked && !correctOption) {
                btnStyle = 'bg-rose-500/18 border-rose-400/70 text-rose-100';
              } else {
                btnStyle = 'bg-slate-900/45 border-slate-800 text-slate-500';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: idx }))}
                className={`text-left rounded-xl p-4 border transition-all cursor-pointer flex items-start gap-3 ${btnStyle}`}
              >
                <span className="font-mono text-xs font-semibold w-6 h-6 rounded-md bg-slate-950/60 flex items-center justify-center shrink-0 mt-0.5">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm font-medium leading-snug flex-1">{opt}</span>
                {isAnswered && correctOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                {isAnswered && picked && !correctOption && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant feedback */}
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-5 rounded-xl p-4 border flex items-start justify-between gap-4 ${
              isCorrect
                ? 'bg-emerald-500/10 border-emerald-400/40'
                : 'bg-amber-500/10 border-amber-400/40'
            }`}
          >
            <div>
              <div
                className={`text-xs font-semibold mb-1 ${
                  isCorrect ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {isCorrect ? 'Correct!' : 'Not quite — review the key concept:'}
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{question.explanation}</p>
            </div>
            {activeQ < QUIZ_QUESTIONS.length - 1 && (
              <button
                type="button"
                onClick={() => setActiveQ((q) => q + 1)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500/25 border border-cyan-400/50 text-white hover:bg-cyan-500/35 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Next question
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

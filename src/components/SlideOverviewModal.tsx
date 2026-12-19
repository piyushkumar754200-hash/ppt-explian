import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SLIDES } from '../data/slidesData';

interface SlideOverviewModalProps {
  open: boolean;
  currentSlide: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function SlideOverviewModal({
  open,
  currentSlide,
  onSelect,
  onClose,
}: SlideOverviewModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#030712]/88 flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="neuro-panel rounded-2xl w-full max-w-5xl max-h-[84vh] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
              <div>
                <h2 className="text-lg font-semibold text-white">Slide Navigation</h2>
                <p className="text-xs text-slate-400">
                  Jump directly to any of the {SLIDES.length} slides
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
                aria-label="Close slide menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto neuro-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className={`text-left rounded-xl p-3.5 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-cyan-500/15 border-cyan-400/70 text-white'
                        : 'bg-slate-900/60 border-slate-700/50 text-slate-300 hover:border-slate-500 hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                      <span
                        className={`font-mono tabular-nums font-medium ${
                          isActive ? 'text-cyan-300' : 'text-slate-400'
                        }`}
                      >
                        {String(slide.id).padStart(2, '0')} / {SLIDES.length}
                      </span>
                      <span className="text-slate-400 truncate">{slide.section}</span>
                    </div>
                    <div className="text-sm font-medium leading-snug text-slate-100">
                      {slide.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

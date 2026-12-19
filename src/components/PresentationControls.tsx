import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Orbit,
  Presentation,
} from 'lucide-react';

interface PresentationControlsProps {
  currentIndex: number;
  totalSlides: number;
  isFullscreen: boolean;
  exploreMode: boolean;
  onPrev: () => void;
  onNext: () => void;
  onOpenMenu: () => void;
  onToggleFullscreen: () => void;
  onToggleExploreMode: () => void;
}

export function PresentationControls({
  currentIndex,
  totalSlides,
  isFullscreen,
  exploreMode,
  onPrev,
  onNext,
  onOpenMenu,
  onToggleFullscreen,
  onToggleExploreMode,
}: PresentationControlsProps) {
  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(680px,94vw)] pointer-events-auto">
      <div className="neuro-panel rounded-2xl px-3 py-2 flex flex-col gap-1.5">
        {/* Progress hairline */}
        <div className="w-full h-1 rounded-full bg-slate-800/90 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          {/* Left: Slide Overview & 3D Explore toggle */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenMenu}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="All slides (G)"
            >
              <LayoutGrid className="w-4 h-4 text-cyan-300" />
              <span className="hidden sm:inline">Slides</span>
            </button>

            <button
              type="button"
              onClick={onToggleExploreMode}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                exploreMode
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                  : 'text-slate-300 hover:bg-slate-800/80 border border-transparent'
              }`}
              title={exploreMode ? 'Return to slide view (E)' : 'Hide text to explore 3D model (E)'}
            >
              {exploreMode ? (
                <>
                  <Presentation className="w-4 h-4" />
                  <span className="hidden sm:inline">Show slide</span>
                </>
              ) : (
                <>
                  <Orbit className="w-4 h-4" />
                  <span className="hidden sm:inline">Explore 3D</span>
                </>
              )}
            </button>
          </div>

          {/* Center: Previous / Counter / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="p-2 rounded-lg text-slate-100 hover:bg-slate-800/90 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Previous slide"
              title="Previous slide (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-mono tabular-nums text-xs sm:text-sm font-medium text-slate-200 min-w-[54px] text-center">
              {currentIndex + 1} / {totalSlides}
            </span>

            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex === totalSlides - 1}
              className="p-2 rounded-lg text-slate-100 bg-cyan-500/20 border border-cyan-400/40 hover:bg-cyan-500/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Next slide"
              title="Next slide (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Fullscreen */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4 text-purple-300" />
            ) : (
              <Maximize2 className="w-4 h-4 text-purple-300" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Present'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

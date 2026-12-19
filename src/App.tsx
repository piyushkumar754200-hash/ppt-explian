import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SLIDES,
  type CameraPreset,
  type SceneVisualState,
} from './data/slidesData';
import { NeuroScene3D } from './components/NeuroScene3D';
import { SlideContent } from './components/SlideContent';
import { PresentationControls } from './components/PresentationControls';
import { SlideOverviewModal } from './components/SlideOverviewModal';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [exploreMode, setExploreMode] = useState(false);
  const [sceneOverride, setSceneOverride] = useState<Partial<SceneVisualState> | null>(null);
  const [cameraOverride, setCameraOverride] = useState<CameraPreset | null>(null);

  const slide = SLIDES[currentIndex];

  // Clear per-slide interactive overrides whenever changing slides
  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setCurrentIndex(clamped);
    setSceneOverride(null);
    setCameraOverride(null);
    setExploreMode(false);
  }, []);

  const goNext = useCallback(() => goToSlide(currentIndex + 1), [currentIndex, goToSlide]);
  const goPrev = useCallback(() => goToSlide(currentIndex - 1), [currentIndex, goToSlide]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframe environments
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard presentation controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setExploreMode(false);
        return;
      }
      if (menuOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'g') {
        setMenuOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'f') {
        void handleToggleFullscreen();
      } else if (e.key.toLowerCase() === 'e') {
        setExploreMode((m) => !m);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, handleToggleFullscreen, menuOpen]);

  const mergedSceneState = useMemo<SceneVisualState>(
    () => ({
      ...slide.scene,
      ...(sceneOverride ?? {}),
    }),
    [slide.scene, sceneOverride],
  );

  const activeCameraPreset = useMemo<CameraPreset>(
    () => cameraOverride ?? slide.camera,
    [cameraOverride, slide.camera],
  );

  const handleOverrideScene = useCallback(
    (patch: Partial<SceneVisualState> | null, camera?: CameraPreset | null) => {
      setSceneOverride(patch);
      if (camera !== undefined) {
        setCameraOverride(camera);
      }
    },
    [],
  );

  // Compute slide alignment wrapper based on layout preset so the 3D brain stays framed
  const wrapperAlignmentClass =
    slide.layout === 'hero-left'
      ? 'justify-start items-center'
      : slide.layout === 'panel-right'
        ? 'justify-end items-center'
        : slide.layout === 'wide-overlay' || slide.layout === 'center-hero'
          ? 'justify-center items-center'
          : 'justify-start items-center';

  const innerWidthClass =
    slide.layout === 'wide-overlay'
      ? 'w-full max-w-5xl'
      : slide.layout === 'center-hero'
        ? 'w-full max-w-xl'
        : slide.layout === 'hero-left'
          ? 'w-full max-w-xl'
          : 'w-full max-w-[490px] lg:max-w-[520px]';

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#050914] text-slate-100">
      {/* Persistent Interactive 3D Brain & Nervous System Viewport */}
      <NeuroScene3D
        sceneState={mergedSceneState}
        cameraPreset={activeCameraPreset}
        exploreMode={exploreMode}
      />

      {/* Minimal Top Presentation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 pointer-events-none transition-opacity duration-300 ${
          exploreMode ? 'opacity-30' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            NeuroAtlas 3D
          </span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline text-xs text-slate-400 truncate">
            Pyramidal &amp; Extrapyramidal Systems
          </span>
        </div>

        <div className="text-xs text-slate-300/90 whitespace-nowrap shrink-0">
          {slide.section}
        </div>
      </header>

      {/* Main Slide Layer (pointer-events-none outside panels so user can orbit 3D anywhere) */}
      <main
        className={`relative z-20 h-full w-full flex px-5 sm:px-10 lg:px-14 pt-16 pb-24 pointer-events-none transition-all duration-300 ${wrapperAlignmentClass} ${
          exploreMode ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: slide.layout === 'panel-right' ? 22 : -18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slide.layout === 'panel-right' ? -18 : 18 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className={`${innerWidthClass} pointer-events-auto`}
          >
            <SlideContent
              slide={slide}
              onStart={() => goToSlide(1)}
              onRestart={() => goToSlide(0)}
              onJumpToQuiz={() => goToSlide(16)}
              onOverrideScene={handleOverrideScene}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Active-Explore Helper when slide text is hidden */}
      {exploreMode && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="neuro-panel rounded-xl px-4 py-1.5 text-xs text-cyan-200">
            3D Explore Mode · Rotate, zoom, or hover structures
          </div>
        </div>
      )}

      {/* Presentation Controls Dock */}
      <PresentationControls
        currentIndex={currentIndex}
        totalSlides={SLIDES.length}
        isFullscreen={isFullscreen}
        exploreMode={exploreMode}
        onPrev={goPrev}
        onNext={goNext}
        onOpenMenu={() => setMenuOpen(true)}
        onToggleFullscreen={() => void handleToggleFullscreen()}
        onToggleExploreMode={() => setExploreMode((m) => !m)}
      />

      {/* Slide Jump Overview Modal */}
      <SlideOverviewModal
        open={menuOpen}
        currentSlide={currentIndex}
        onSelect={goToSlide}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
}

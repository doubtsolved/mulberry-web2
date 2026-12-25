import { useCallback, useRef, useState } from 'react';
import { BookOpen24Regular, CalendarLtr24Regular, Eye24Regular } from '@fluentui/react-icons';
import { APP_SCREENS } from '../data/siteContent';
import { useLiquidGlass } from '../hooks/useLiquidGlass';
import type { ThemeMode } from '../hooks/useTheme';
import { triggerHaptic } from '../lib/haptics';

function ScreenFallbackIcon({ id }: { id: 'shelf' | 'desk' | 'reader' }) {
  if (id === 'desk') return <CalendarLtr24Regular className="w-9 h-9" />;
  if (id === 'reader') return <Eye24Regular className="w-9 h-9" />;
  return <BookOpen24Regular className="w-9 h-9" />;
}

interface PhoneShowcaseProps {
  theme: ThemeMode;
}

export function PhoneShowcase({ theme }: PhoneShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedScreens, setFailedScreens] = useState<Record<string, boolean>>({});
  const frameRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const tablistGlassRef = useLiquidGlass<HTMLDivElement>({
    theme,
    shape: 'pill',
    tintLight: 0.56,
    tintDark: 0.62,
    frostLight: 0.36,
    frostDark: 0.28,
    refraction: 74,
    dispersion: 2.0,
    backdropBlur: 6,
  });

  const handleSelectScreen = useCallback((index: number) => {
    setActiveIndex((prev) => {
      if (prev === index) return prev;
      triggerHaptic('light');
      return index;
    });
  }, []);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const container = containerRef.current;
    const frame = frameRef.current;
    if (!container || !frame) return;

    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / 28).toFixed(2);
    const rotateY = (x / 22).toFixed(2);

    frame.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.018, 1.018, 1.018)`;
  }, []);

  const handlePointerLeave = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }, []);

  const activeScreen = APP_SCREENS[activeIndex];

  return (
    <div id="showcase" className="scroll-mt-24 flex flex-col items-center gap-5 lg:justify-center">
      {/* Interactive Screen Switcher */}
      <div
        ref={tablistGlassRef}
        role="tablist"
        aria-label="Mulberry app screens"
        className="glass-control rounded-full p-1 inline-flex items-center gap-1 max-w-full"
      >
        {APP_SCREENS.map((screen, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`screen-panel-${screen.id}`}
              onClick={() => handleSelectScreen(index)}
              className={`rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'bg-[var(--accent)] text-[var(--accent-foreground)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      {/* 3D Tilt Hardware Chassis */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative py-2 flex items-center justify-center select-none"
      >
        <div ref={frameRef} className="phone-chassis">
          <div className="phone-punchhole" aria-hidden="true" />
          <div className="phone-screen">
            {APP_SCREENS.map((screen, index) => {
              const isActive = index === activeIndex;
              const isFailed = Boolean(failedScreens[screen.id]);

              return (
                <div
                  key={screen.id}
                  id={`screen-panel-${screen.id}`}
                  role="tabpanel"
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-[0.97] z-0 pointer-events-none'
                  }`}
                >
                  {isFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-4 px-8 text-center bg-gradient-to-b from-[var(--bg-surface)] to-[var(--bg-canvas)] text-[var(--text-primary)]">
                      <span className="w-16 h-16 rounded-2xl btn-tonal inline-flex items-center justify-center text-[var(--accent)]">
                        <ScreenFallbackIcon id={screen.id} />
                      </span>
                      <div className="space-y-1.5">
                        <p className="font-display font-semibold text-lg">{screen.fallbackTitle}</p>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {screen.fallbackSubtitle}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      onError={() =>
                        setFailedScreens((prev) => ({ ...prev, [screen.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              );
            })}
            <div className="phone-glass-glare pointer-events-none absolute inset-0 z-20" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Caption for active screen */}
      <p className="text-xs sm:text-sm text-[var(--text-secondary)] text-center max-w-xs leading-relaxed min-h-[2.5rem]">
        {activeScreen.caption}
      </p>
    </div>
  );
}

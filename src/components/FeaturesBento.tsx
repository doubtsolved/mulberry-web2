import {
  CalendarLtr24Regular,
  Cast24Regular,
  CloudArrowUp24Regular,
  Eye24Regular,
  Library24Regular,
  TabletLaptop24Regular,
} from '@fluentui/react-icons';
import { FEATURES, type FeatureItem } from '../data/siteContent';
import { useLiquidGlass } from '../hooks/useLiquidGlass';
import type { ThemeMode } from '../hooks/useTheme';

function FeatureIcon({ id }: { id: FeatureItem['id'] }) {
  switch (id) {
    case 'shelf':
      return <Library24Regular className="w-6 h-6" />;
    case 'comfort':
      return <Eye24Regular className="w-6 h-6" />;
    case 'desk':
      return <CalendarLtr24Regular className="w-6 h-6" />;
    case 'tablet':
      return <TabletLaptop24Regular className="w-6 h-6" />;
    case 'community':
      return <CloudArrowUp24Regular className="w-6 h-6" />;
    case 'air':
      return <Cast24Regular className="w-6 h-6" />;
  }
}

interface FeaturesBentoProps {
  theme: ThemeMode;
}

export function FeaturesBento({ theme }: FeaturesBentoProps) {
  const gridGlassRef = useLiquidGlass<HTMLDivElement>({
    theme,
    targets: '[data-glass-card]',
    tintLight: 0.48,
    tintDark: 0.56,
    frostLight: 0.32,
    frostDark: 0.26,
    refraction: 68,
    dispersion: 2.0,
    backdropBlur: 6,
  });

  return (
    <section id="features" className="scroll-mt-24 space-y-10">
      <div className="space-y-2.5 text-center md:text-left max-w-2xl">
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          Library <span aria-hidden="true">·</span> Reader <span aria-hidden="true">·</span> Study Desk
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[var(--text-primary)]">
          Built for medical study.
        </h2>
      </div>

      {/* Balanced asymmetric bento layout (4/2, 2/4, 3/3) sharing one WebGL2 context */}
      <div ref={gridGlassRef} className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
        {FEATURES.map((feature, idx) => {
          const spanClass =
            feature.span === '4'
              ? 'md:col-span-4'
              : feature.span === '3'
                ? 'md:col-span-3'
                : 'md:col-span-2';
          const isWide = feature.span === '4';
          return (
            <article
              key={feature.id}
              data-glass-card
              className={`liquid-glass liquid-glass-interactive rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-6 ${spanClass}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="w-11 h-11 rounded-2xl btn-tonal inline-flex items-center justify-center text-[var(--accent)] shrink-0">
                  <FeatureIcon id={feature.id} />
                </span>
                <span className="text-xs font-medium text-[var(--text-tertiary)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="font-display font-semibold text-xl tracking-tight text-[var(--text-primary)]">
                    {feature.title}
                  </h3>
                  {feature.meta ? (
                    <span className="text-xs font-medium text-[var(--accent)]">
                      {feature.meta}
                    </span>
                  ) : null}
                </div>
                <p
                  className={`text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] ${
                    isWide ? 'max-w-xl' : ''
                  }`}
                >
                  {feature.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

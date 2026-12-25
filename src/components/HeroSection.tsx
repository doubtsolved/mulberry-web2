import { ArrowDownload24Regular } from '@fluentui/react-icons';
import { HERO_METRICS } from '../data/siteContent';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { ThemeMode } from '../hooks/useTheme';
import { triggerHaptic } from '../lib/haptics';
import { PhoneShowcase } from './PhoneShowcase';

interface HeroSectionProps {
  release: ReleaseInfo;
  theme: ThemeMode;
}

export function HeroSection({ release, theme }: HeroSectionProps) {
  const downloadLabel =
    release.status === 'ready' && release.sizeMb
      ? `Download ${release.versionTag} APK (${release.sizeMb} MB)`
      : release.status === 'ready'
        ? `Download ${release.versionTag} APK`
        : 'Download Latest APK';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
      {/* Left column: Value proposition, live CTA, unboxed metrics */}
      <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
        {/* Display headline */}
        <div className="space-y-4">
          <h1 className="font-display font-bold text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            Your Medical Library.{' '}
            <span className="text-[var(--accent)]">Zero Back Pain.</span>
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0">
            Standard books, PYQs, atlases, practical books, handwritten notes, and study schedules
            in one calm offline space.
          </p>
        </div>

        {/* Single primary CTA */}
        <div className="flex items-center justify-center lg:justify-start pt-1">
          <a
            href={release.apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic('medium')}
            className="btn-accent w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <ArrowDownload24Regular className="w-5 h-5 shrink-0" />
            <span className="tabular-nums">{downloadLabel}</span>
          </a>
        </div>

        {/* Unboxed minimal spec strip separated by hairline dividers */}
        <div className="pt-6 border-t border-[var(--divider)] grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1 text-center lg:text-left">
              <p className="font-display font-semibold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right column: Interactive 3D phone screen switcher */}
      <div className="lg:col-span-6">
        <PhoneShowcase theme={theme} />
      </div>
    </section>
  );
}

import { ArrowDownload20Regular } from '@fluentui/react-icons';
import { NAV_LINKS } from '../data/siteContent';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import { useLiquidGlass } from '../hooks/useLiquidGlass';
import type { ThemeMode } from '../hooks/useTheme';
import { triggerHaptic } from '../lib/haptics';
import { MulberryMark } from './MulberryMark';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  release: ReleaseInfo;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ release, theme, onToggleTheme }: NavbarProps) {
  const glassNavRef = useLiquidGlass<HTMLElement>({
    theme,
    shape: 'pill',
    tintLight: 0.54,
    tintDark: 0.62,
    frostLight: 0.34,
    frostDark: 0.28,
    refraction: 76,
    dispersion: 2.2,
    backdropBlur: 8,
  });

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6 lg:px-8">
      <nav
        ref={glassNavRef}
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto liquid-glass-nav rounded-full h-14 px-3.5 sm:px-5 flex items-center justify-between gap-4 sm:gap-8"
      >
        {/* Zone 1: Single-line brand mark + wordmark */}
        <a
          href="#"
          onClick={() => triggerHaptic('light')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <MulberryMark className="w-7 h-7 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
          <span className="font-display font-semibold text-base tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0">
            Mulberry
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => triggerHaptic('light')}
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-current after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Zone 3: Single theme toggle icon + primary action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={release.apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic('medium')}
            className="btn-accent inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <ArrowDownload20Regular className="w-4 h-4 shrink-0" />
            <span>Get App</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

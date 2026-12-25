import { SITE_LINKS } from '../data/siteContent';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import { triggerHaptic } from '../lib/haptics';
import { MulberryMark } from './MulberryMark';

interface FooterProps {
  release: ReleaseInfo;
}

export function Footer({ release }: FooterProps) {
  return (
    <footer className="border-t border-[var(--divider)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-2.5">
          <MulberryMark size="sm" />
          <span className="font-display font-semibold text-[var(--text-primary)] tabular-nums">
            Mulberry {release.versionTag}
          </span>
          <span aria-hidden="true">·</span>
          <span>Built by Sahabul, SCCGMCH</span>
        </div>

        <div className="flex items-center gap-6 font-medium">
          <a
            href={release.apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic('light')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            Latest APK
          </a>
          <a
            href={SITE_LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic('light')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            Telegram
          </a>
          <a
            href={SITE_LINKS.upiDeepLink}
            onClick={() => triggerHaptic('light')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            Support via UPI
          </a>
        </div>
      </div>
    </footer>
  );
}

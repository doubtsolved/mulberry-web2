import { useEffect, useRef, useState } from 'react';
import {
  Checkmark20Regular,
  Copy20Regular,
  DrinkCoffee24Regular,
  ErrorCircle20Regular,
  Open16Regular,
  QrCode24Regular,
} from '@fluentui/react-icons';
import { SITE_LINKS } from '../data/siteContent';
import { useLiquidGlass } from '../hooks/useLiquidGlass';
import type { ThemeMode } from '../hooks/useTheme';
import { triggerHaptic } from '../lib/haptics';

type CopyStatus = 'idle' | 'copied' | 'error';

interface CreatorSupportProps {
  theme: ThemeMode;
}

export function CreatorSupport({ theme }: CreatorSupportProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [qrFailed, setQrFailed] = useState(false);
  const timerRef = useRef<number | null>(null);

  const sectionGlassRef = useLiquidGlass<HTMLElement>({
    theme,
    targets: '[data-glass-card]',
    tintLight: 0.50,
    tintDark: 0.58,
    frostLight: 0.34,
    frostDark: 0.28,
    refraction: 66,
    dispersion: 2.0,
    backdropBlur: 6,
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyUpi = async () => {
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SITE_LINKS.upiId);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = SITE_LINKS.upiId;
        textarea.setAttribute('readonly', '');
        textarea.className = 'fixed -left-[9999px] opacity-0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (copied) {
      triggerHaptic('success');
      setCopyStatus('copied');
    } else {
      setCopyStatus('error');
    }

    timerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2600);
  };

  return (
    <section
      ref={sectionGlassRef}
      id="creator"
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
    >
      {/* Creator credit card */}
      <div
        data-glass-card
        className="lg:col-span-7 liquid-glass rounded-[28px] p-7 sm:p-9 flex flex-col justify-between gap-8"
      >
        <div className="space-y-4">
          <p className="text-xs font-medium text-[var(--text-secondary)]">
            Coded between dissection hall and viva
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[var(--text-primary)]">
            Crafted by a med student, for med students.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
            “Built so none of us have to carry a 15 kg backpack to the wards or get blinded by white
            PDFs at 2 AM before prof exams.”
          </p>
        </div>

        <div className="pt-6 border-t border-[var(--divider)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <span
              className="w-12 h-12 rounded-2xl bg-[var(--accent)] text-[var(--accent-foreground)] font-display font-bold text-base inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              SM
            </span>
            <div className="space-y-0.5">
              <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                Sahabul Mondal
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-snug">
                MBBS Student <span aria-hidden="true">·</span> Sarat Chandra Chattopadhyay
                Government Medical College
              </p>
            </div>
          </div>

          <a
            href={SITE_LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic('light')}
            className="btn-tonal inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>GitHub Repo</span>
            <Open16Regular className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      {/* Buy Me a Chai UPI support card */}
      <div
        data-glass-card
        className="lg:col-span-5 liquid-glass rounded-[28px] p-7 sm:p-9 flex flex-col justify-between gap-7"
      >
        <div className="flex items-start justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Community support
            </p>
            <h3 className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]">
              Buy Me a Chai
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              Mulberry is free and open. Fuel late-night updates via any UPI app.
            </p>
          </div>

          {/* Scannable UPI QR Code */}
          <div className="p-2 rounded-2xl bg-[var(--qr-frame-bg)] border border-black/10 shrink-0 flex items-center justify-center w-24 h-24">
            {qrFailed ? (
              <div className="flex flex-col items-center justify-center gap-1 text-[#2B1E1A] text-center">
                <QrCode24Regular className="w-7 h-7" />
                <span className="text-[10px] font-medium leading-tight">UPI QR</span>
              </div>
            ) : (
              <img
                src={SITE_LINKS.upiQrUrl}
                alt="Scan QR code to pay Sahabul Mondal via UPI"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                onError={() => setQrFailed(true)}
                className="w-full h-full object-contain rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href={SITE_LINKS.upiDeepLink}
            onClick={() => triggerHaptic('medium')}
            className="btn-accent w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-5 text-sm font-semibold whitespace-nowrap"
          >
            <DrinkCoffee24Regular className="w-5 h-5 shrink-0" />
            <span>Send Chai via UPI App</span>
          </a>

          <button
            type="button"
            onClick={handleCopyUpi}
            className="btn-tonal w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-xs font-semibold whitespace-nowrap cursor-pointer tabular-nums"
          >
            {copyStatus === 'copied' ? (
              <>
                <Checkmark20Regular className="w-4 h-4 shrink-0" />
                <span>Copied {SITE_LINKS.upiId}</span>
              </>
            ) : copyStatus === 'error' ? (
              <>
                <ErrorCircle20Regular className="w-4 h-4 shrink-0" />
                <span>Copy failed — {SITE_LINKS.upiId}</span>
              </>
            ) : (
              <>
                <Copy20Regular className="w-4 h-4 shrink-0" />
                <span>Copy UPI ID: {SITE_LINKS.upiId}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

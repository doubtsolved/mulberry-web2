import { useEffect, useRef } from 'react';
import { LiquidGlass, type LiquidGlassElementOptions } from 'apple-liquid-glass-webgl';
import type { ThemeMode } from './useTheme';

interface UseLiquidGlassOptions {
  theme: ThemeMode;
  targets?: string;
  shape?: 'auto' | 'rect' | 'pill' | 'circle';
  tintLight?: number;
  tintDark?: number;
  frostLight?: number;
  frostDark?: number;
  refraction?: number;
  dispersion?: number;
  backdropBlur?: number;
  bleed?: number;
}

function buildOptions(options: UseLiquidGlassOptions): LiquidGlassElementOptions {
  const isOled = options.theme === 'oled';

  return {
    backdrop: 'auto',
    targets: options.targets,
    shape: options.shape ?? 'auto',
    tintTone: isOled ? 'dark' : 'light',
    tint: isOled ? (options.tintDark ?? 0.56) : (options.tintLight ?? 0.48),
    frost: isOled ? (options.frostDark ?? 0.30) : (options.frostLight ?? 0.36),
    maxDpr: 2,
    bleed: options.bleed,
    zIndex: -1,
    fallback: 'css',
    respectReducedTransparency: true,
    material: {
      refraction: options.refraction ?? 72,
      dispersion: options.dispersion ?? 2.1,
      backdropBlur: options.backdropBlur ?? 6,
      edgeReach: 0.14,
      edgeWidth: 0.22,
      body: isOled ? 0.78 : 0.72,
      absorption: isOled ? 0.62 : 0.52,
      rim: isOled ? 0.30 : 0.26,
      reflection: isOled ? 0.34 : 0.30,
      highlight: isOled ? 0.34 : 0.38,
      lightAngle: 136,
      echo: 0.26,
      hairline: isOled ? 0.85 : 0.88,
      hairWidth: 0.52,
    },
  };
}

/**
 * Mounts an apple-liquid-glass-webgl surface (or grouped `targets` on one shared
 * WebGL2 context) and keeps its optical parameters synchronized with the active theme.
 */
export function useLiquidGlass<T extends HTMLElement>(options: UseLiquidGlassOptions) {
  const ref = useRef<T | null>(null);
  const instanceRef = useRef<LiquidGlass | null>(null);

  const {
    theme,
    targets,
    shape,
    tintLight,
    tintDark,
    frostLight,
    frostDark,
    refraction,
    dispersion,
    backdropBlur,
    bleed,
  } = options;

  // Mount once and destroy cleanly on unmount (StrictMode-safe).
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const glass = new LiquidGlass(
      element,
      buildOptions({
        theme,
        targets,
        shape,
        tintLight,
        tintDark,
        frostLight,
        frostDark,
        refraction,
        dispersion,
        backdropBlur,
        bleed,
      }),
    );
    instanceRef.current = glass;

    return () => {
      glass.destroy();
      if (instanceRef.current === glass) {
        instanceRef.current = null;
      }
    };
    // Mount lifecycle intentionally ignores theme/style tweaks; handled by update() below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targets]);

  // Synchronize optical material & tint tone whenever theme or style parameters change.
  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;

    instance.update(
      buildOptions({
        theme,
        targets,
        shape,
        tintLight,
        tintDark,
        frostLight,
        frostDark,
        refraction,
        dispersion,
        backdropBlur,
        bleed,
      }),
    );
    instance.refresh();
  }, [
    theme,
    targets,
    shape,
    tintLight,
    tintDark,
    frostLight,
    frostDark,
    refraction,
    dispersion,
    backdropBlur,
    bleed,
  ]);

  return ref;
}

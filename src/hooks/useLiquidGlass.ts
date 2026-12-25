import { useEffect, useRef } from 'react';
import { LiquidGlass, type LiquidGlassElementOptions } from 'apple-liquid-glass-webgl';
import type { ThemeMode } from './useTheme';

interface UseLiquidGlassOptions {
  theme: ThemeMode;
  targets?: string;
  shape?: 'auto' | 'rect' | 'pill' | 'circle';
  tintLight?: number;
  tintDark?: number;
  refraction?: number;
  dispersion?: number;
  bleed?: number;
}

function buildOptions(options: UseLiquidGlassOptions): LiquidGlassElementOptions {
  const isOled = options.theme === 'oled';

  return {
    backdrop: 'auto',
    targets: options.targets,
    shape: options.shape ?? 'auto',
    tintTone: isOled ? 'dark' : 'light',
    tint: isOled ? (options.tintDark ?? 0.36) : (options.tintLight ?? 0.30),
    frost: 0,
    maxDpr: 2,
    bleed: options.bleed,
    zIndex: -1,
    fallback: 'none',
    respectReducedTransparency: true,
    material: {
      refraction: options.refraction ?? 78,
      dispersion: options.dispersion ?? 2.2,
      backdropBlur: 0,
      edgeReach: 0.14,
      edgeWidth: 0.22,
      body: isOled ? 0.78 : 0.72,
      absorption: isOled ? 0.60 : 0.50,
      rim: isOled ? 0.32 : 0.28,
      reflection: isOled ? 0.36 : 0.32,
      highlight: isOled ? 0.36 : 0.40,
      lightAngle: 136,
      echo: 0.28,
      hairline: isOled ? 0.88 : 0.90,
      hairWidth: 0.54,
    },
  };
}

/**
 * Mounts an apple-liquid-glass-webgl surface (or grouped `targets` on one shared
 * WebGL2 context) with pure optical refraction and no legacy frosted CSS blur layer.
 */
export function useLiquidGlass<T extends HTMLElement>(options: UseLiquidGlassOptions) {
  const ref = useRef<T | null>(null);
  const instanceRef = useRef<LiquidGlass | null>(null);

  const { theme, targets, shape, tintLight, tintDark, refraction, dispersion, bleed } = options;

  // Mount once and destroy cleanly on unmount (StrictMode-safe).
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const glass = new LiquidGlass(
      element,
      buildOptions({ theme, targets, shape, tintLight, tintDark, refraction, dispersion, bleed }),
    );
    instanceRef.current = glass;

    return () => {
      glass.destroy();
      if (instanceRef.current === glass) {
        instanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targets]);

  // Synchronize optical material & tint tone whenever theme or parameters change.
  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;

    instance.update(
      buildOptions({ theme, targets, shape, tintLight, tintDark, refraction, dispersion, bleed }),
    );
    instance.refresh();
  }, [theme, targets, shape, tintLight, tintDark, refraction, dispersion, bleed]);

  return ref;
}

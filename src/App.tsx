import { useEffect } from 'react';
import { LiquidGlass } from 'apple-liquid-glass-webgl';
import { CreatorSupport } from './components/CreatorSupport';
import { FeaturesBento } from './components/FeaturesBento';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { useLatestRelease } from './hooks/useLatestRelease';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const release = useLatestRelease();

  // Keep every mounted WebGL2 glass surface synchronized after theme transitions settle.
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => LiquidGlass.refreshAll());
    const timer = window.setTimeout(() => LiquidGlass.refreshAll(), 320);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [theme]);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Optical ambient light fields without CSS filter blur so WebGL2 refraction captures them directly */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        <div className="ambient-ribbon absolute inset-0" />
        <div className="ambient-field-1 ambient-drift w-[48rem] h-[48rem] rounded-full absolute -top-52 -left-44" />
        <div className="ambient-field-2 ambient-drift-reverse w-[52rem] h-[52rem] rounded-full absolute top-[18%] -right-52" />
        <div className="ambient-field-3 ambient-drift w-[46rem] h-[46rem] rounded-full absolute -bottom-44 left-[20%]" />
      </div>

      <Navbar release={release} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 sm:pb-24 space-y-24 sm:space-y-28">
        <HeroSection release={release} theme={theme} />
        <FeaturesBento theme={theme} />
        <CreatorSupport theme={theme} />
      </main>

      <Footer release={release} />
    </div>
  );
}

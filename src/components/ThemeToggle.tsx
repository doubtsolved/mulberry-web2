import { WeatherMoon20Regular, WeatherSunny20Regular } from '@fluentui/react-icons';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isOled = theme === 'oled';
  const label = isOled ? 'Switch to Warm Sepia theme' : 'Switch to Pitch OLED theme';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="glass-control relative inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--text-primary)] hover:text-[var(--accent)] active:scale-95 transition-[color,transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shrink-0"
    >
      <WeatherSunny20Regular
        className={`w-[18px] h-[18px] absolute transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOled ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75 pointer-events-none'
        }`}
      />
      <WeatherMoon20Regular
        className={`w-[18px] h-[18px] absolute transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !isOled ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-75 pointer-events-none'
        }`}
      />
    </button>
  );
}

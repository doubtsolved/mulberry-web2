import { useState } from 'react';
import { BookOpen24Regular } from '@fluentui/react-icons';
import { SITE_LINKS } from '../data/siteContent';

interface MulberryMarkProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function MulberryMark({ className = '', size = 'md' }: MulberryMarkProps) {
  const [failed, setFailed] = useState(false);

  const sizeClass = size === 'sm' ? 'w-5 h-5' : 'w-8 h-8';

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl text-[var(--accent)] ${sizeClass} ${className}`}
        aria-hidden="true"
      >
        <BookOpen24Regular className="w-full h-full" />
      </span>
    );
  }

  return (
    <img
      src={SITE_LINKS.logo}
      alt="Mulberry"
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} object-contain shrink-0 ${className}`}
    />
  );
}

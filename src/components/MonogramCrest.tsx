interface MonogramCrestProps {
  initials: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function MonogramCrest({ initials, variant = 'dark', size = 'md' }: MonogramCrestProps) {
  const dimensions =
    size === 'sm' ? 'w-9 h-9 text-xs' : size === 'lg' ? 'w-14 h-14 text-lg' : 'w-10 h-10 text-sm';

  const bgFill = variant === 'dark' ? '#0B1F3A' : '#FBF9F5';
  const textFill = variant === 'dark' ? '#FBF9F5' : '#0B1F3A';
  const strokeGold = '#C5A059';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${dimensions}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect x="1.5" y="1.5" width="45" height="45" rx="4" fill={bgFill} stroke={strokeGold} strokeWidth="1.25" />
        <rect x="4.5" y="4.5" width="39" height="39" rx="2" stroke={strokeGold} strokeOpacity="0.45" strokeWidth="0.75" />
        <path d="M16 40H32" stroke={strokeGold} strokeWidth="1" strokeOpacity="0.85" />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-serif font-semibold tracking-wider -mt-0.5"
        style={{ color: textFill }}
      >
        {initials}
      </span>
    </div>
  );
}

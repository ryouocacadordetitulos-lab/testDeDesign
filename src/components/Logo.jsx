export default function Logo({ size = 'md', white = false }) {
  const sizes = {
    sm: { icon: 32, text: '1rem', sub: '0.5rem' },
    md: { icon: 48, text: '1.3rem', sub: '0.6rem' },
    lg: { icon: 72, text: '1.8rem', sub: '0.75rem' },
  };
  const s = sizes[size];
  const gold = white ? '#FFFFFF' : '#D4A942';
  const goldLight = white ? '#EEE' : '#F0C96A';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {/* Icon Mark */}
      <svg width={s.icon} height={s.icon} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hat brim */}
        <ellipse cx="32" cy="44" rx="26" ry="6" fill={gold} opacity="0.15"/>
        <ellipse cx="32" cy="44" rx="26" ry="6" fill="none" stroke={gold} strokeWidth="1.5"/>
        {/* Hat crown */}
        <path d="M12 44 C12 44 14 20 32 20 C50 20 52 44 52 44" fill={gold} opacity="0.2"/>
        <path d="M12 44 C12 44 14 20 32 20 C50 20 52 44 52 44" fill="none" stroke={gold} strokeWidth="2"/>
        {/* Hat band */}
        <line x1="12" y1="38" x2="52" y2="38" stroke={gold} strokeWidth="2.5"/>
        {/* Star on band */}
        <path d="M32 33 L33.2 36.6 L37 36.6 L34 38.8 L35.2 42.4 L32 40.2 L28.8 42.4 L30 38.8 L27 36.6 L30.8 36.6 Z" fill={goldLight}/>
        {/* Title deed / document */}
        <rect x="24" y="7" width="16" height="20" rx="2" fill={gold} opacity="0.2" stroke={gold} strokeWidth="1.5"/>
        <line x1="27" y1="12" x2="37" y2="12" stroke={gold} strokeWidth="1.2"/>
        <line x1="27" y1="15" x2="37" y2="15" stroke={gold} strokeWidth="1.2"/>
        <line x1="27" y1="18" x2="33" y2="18" stroke={gold} strokeWidth="1.2"/>
        {/* Dollar sign on deed */}
        <text x="32" y="25" textAnchor="middle" fontSize="7" fill={goldLight} fontWeight="bold">$</text>
      </svg>

      {/* Text */}
      <div style={{ lineHeight: 1 }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: s.text,
          letterSpacing: '0.15em',
          color: gold,
          lineHeight: 1.1,
        }}>
          CAÇADOR
        </div>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: s.sub,
          letterSpacing: '0.35em',
          color: goldLight,
          opacity: 0.8,
        }}>
          DE TÍTULOS
        </div>
      </div>
    </div>
  );
}

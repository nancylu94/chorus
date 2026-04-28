import { Persona } from '../data/personas';

interface Props {
  persona: Persona;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  dimmed?: boolean;
  onClick?: () => void;
}

const sizes = {
  sm: { outer: 32, inner: 28, font: 11, ring: 2 },
  md: { outer: 40, inner: 34, font: 14, ring: 3 },
  lg: { outer: 56, inner: 48, font: 18, ring: 4 },
};

export default function PersonaAvatar({ persona, size = 'md', active = false, dimmed = false, onClick }: Props) {
  const s = sizes[size];

  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      style={{
        width: s.outer,
        height: s.outer,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'opacity 0.2s, transform 0.15s',
        opacity: dimmed ? 0.35 : 1,
        transform: active ? 'scale(1.05)' : 'scale(1)',
        flexShrink: 0,
      }}
      aria-label={`${persona.name} (${persona.role})`}
    >
      <div
        style={{
          width: s.outer,
          height: s.outer,
          borderRadius: '50%',
          border: `${s.ring}px solid ${active ? persona.color : 'transparent'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.25s ease',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: s.inner,
            height: s.inner,
            borderRadius: '50%',
            backgroundColor: persona.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 700,
            fontSize: s.font,
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.03em',
            userSelect: 'none',
          }}
        >
          {persona.initials}
        </div>
      </div>
    </button>
  );
}

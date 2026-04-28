import { useState } from 'react';
import { PERSONAS, PERSONA_ORDER, PersonaId } from '../data/personas';
import PersonaAvatar from './PersonaAvatar';

interface Props {
  activePersona: PersonaId;
  onEnterFeed: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Settings({ activePersona, onEnterFeed, darkMode, toggleDarkMode }: Props) {
  const [mentorMode, setMentorMode] = useState<Record<PersonaId, boolean>>({
    denise: false,
    amon: false,
    nancy: false,
  });
  const dark = darkMode;

  return (
    <div
      className={`min-h-dvh flex flex-col ${dark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Header */}
      <div className={`sticky top-0 z-10 px-5 py-4 flex items-center justify-between border-b ${dark ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
        <div>
          <h1 className="text-xl font-bold">Your Chorus</h1>
          <p className={`text-xs mt-0.5 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Three voices, configured to you.
          </p>
        </div>
        <button
          onClick={toggleDarkMode}
          className={`w-9 h-9 rounded-full flex items-center justify-center ${dark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'} transition-colors`}
          aria-label="Toggle dark mode"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      {/* Cards */}
      <div className="flex-1 flex flex-col gap-3 px-4 py-4 max-w-lg mx-auto w-full">
        {PERSONA_ORDER.map(id => {
          const p = PERSONAS[id];
          const isActive = id === activePersona;
          return (
            <div
              key={id}
              className="rounded-2xl p-5 transition-all"
              style={{
                background: dark ? 'rgba(255,255,255,0.04)' : '#fff',
                border: `1.5px solid ${isActive ? p.color : dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                boxShadow: isActive
                  ? `0 0 0 1px ${p.color}33, 0 4px 16px ${p.color}18`
                  : dark
                  ? 'none'
                  : '0 1px 4px rgba(0,0,0,0.06)',
              }}
            >
              <div className="flex items-start gap-3">
                <PersonaAvatar persona={p} size="lg" active={isActive} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-base">{p.name}</span>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ background: `${p.color}20`, color: p.color }}
                    >
                      {p.role}
                    </span>
                    {isActive && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                        Active
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 leading-snug ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {p.tagline}
                  </p>
                </div>
              </div>

              {/* Toggles */}
              <div className={`mt-4 pt-4 flex flex-col gap-3 border-t ${dark ? 'border-gray-800' : 'border-gray-100'}`}>
                <ToggleRow
                  label="Active in feed"
                  sub="Surfaces comments from this persona"
                  checked={true}
                  color={p.color}
                  dark={dark}
                  onChange={() => {}}
                />
                <ToggleRow
                  label="Mentor mode"
                  sub="Adds structured breakdowns to responses"
                  checked={mentorMode[id]}
                  color={p.color}
                  dark={dark}
                  onChange={() => setMentorMode(m => ({ ...m, [id]: !m[id] }))}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Enter Feed CTA */}
      <div className={`sticky bottom-0 px-4 pb-8 pt-4 ${dark ? 'bg-gray-950' : 'bg-gray-50'} border-t ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-lg mx-auto">
          <button
            onClick={onEnterFeed}
            style={{ background: '#1d9bf0' }}
            className="w-full py-3.5 rounded-full text-white font-semibold text-base hover:opacity-90 active:opacity-75 transition-opacity"
          >
            Enter feed →
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  sub,
  checked,
  color,
  dark,
  onChange,
}: {
  label: string;
  sub: string;
  checked: boolean;
  color: string;
  dark: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className={`text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-700'}`}>{label}</p>
        <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{sub}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        style={{
          width: 44,
          height: 26,
          borderRadius: 13,
          background: checked ? color : dark ? '#374151' : '#d1d5db',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          transition: 'background 0.2s',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 3,
            left: checked ? 21 : 3,
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: '#fff',
            transition: 'left 0.2s ease',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}
        />
      </button>
    </div>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

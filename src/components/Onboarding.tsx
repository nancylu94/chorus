import { useState } from 'react';
import { PERSONAS, PERSONA_ORDER, PersonaId } from '../data/personas';
import PersonaAvatar from './PersonaAvatar';

interface Props {
  onComplete: (chosenPersona: PersonaId) => void;
  darkMode: boolean;
}

const steps = [
  {
    key: 'intro',
    eyebrow: '01 / 03',
    headline: 'Meet your Chorus.',
    body: 'Three voices, in your feed with you. Privately.',
    visual: 'voices',
  },
  {
    key: 'private',
    eyebrow: '02 / 03',
    headline: 'They speak only to you.',
    body: 'Context, not censorship.',
    visual: 'comment',
  },
  {
    key: 'choose',
    eyebrow: '03 / 03',
    headline: 'Choose who\'s loudest today.',
    body: 'You can switch anytime inside the feed.',
    visual: 'personas',
  },
];

export default function Onboarding({ onComplete, darkMode }: Props) {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<PersonaId>('denise');
  const [animKey, setAnimKey] = useState(0);

  const goNext = () => {
    if (step < steps.length - 1) {
      setAnimKey(k => k + 1);
      setStep(s => s + 1);
    } else {
      onComplete(chosen);
    }
  };

  const dark = darkMode;

  return (
    <div
      className={`min-h-dvh flex flex-col items-center justify-between ${dark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Skip */}
      <div className="w-full max-w-md px-6 pt-6 flex justify-end">
        <button
          onClick={() => onComplete(chosen)}
          className={`text-sm font-medium ${dark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'} transition-colors`}
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div
        key={animKey}
        className="flex-1 flex flex-col items-center justify-center w-full max-w-md px-8 pb-4 fade-in-up"
      >
        {/* Visual */}
        <div className="mb-10 w-full flex items-center justify-center">
          {steps[step].visual === 'voices' && <VoicesVisual dark={dark} />}
          {steps[step].visual === 'comment' && <CommentVisual dark={dark} />}
          {steps[step].visual === 'personas' && (
            <PersonaChoiceVisual dark={dark} chosen={chosen} onChoose={setChosen} />
          )}
        </div>

        {/* Text */}
        <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
          {steps[step].eyebrow}
        </p>
        <h1 className="text-3xl font-bold text-center mb-3 leading-tight">
          {steps[step].headline}
        </h1>
        <p className={`text-base text-center leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          {steps[step].body}
        </p>
      </div>

      {/* Step dots + CTA */}
      <div className="w-full max-w-md px-8 pb-10 flex flex-col items-center gap-6">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === step ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: i === step ? '#1d9bf0' : (dark ? '#374151' : '#d1d5db'),
                transition: 'width 0.3s ease, background 0.3s ease',
              }}
            />
          ))}
        </div>
        <button
          onClick={goNext}
          style={{ background: '#1d9bf0' }}
          className="w-full py-3.5 rounded-full text-white font-semibold text-base hover:opacity-90 active:opacity-75 transition-opacity"
        >
          {step < steps.length - 1 ? 'Continue' : 'Enter Chorus'}
        </button>
      </div>
    </div>
  );
}

function VoicesVisual({ dark }: { dark: boolean }) {
  const personas = PERSONA_ORDER.map(id => PERSONAS[id]);
  return (
    <div className="relative w-56 h-44 flex items-center justify-center">
      {/* Concentric circles */}
      {[100, 75, 50].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: size * 1.6,
            height: size * 1.6,
            border: `1px solid ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`,
          }}
        />
      ))}
      {/* Center wordmark */}
      <div className={`relative z-10 flex flex-col items-center gap-3`}>
        <span
          className="text-2xl font-bold tracking-tight"
          style={{ color: '#1d9bf0' }}
        >
          chorus
        </span>
        <div className="flex gap-3">
          {personas.map(p => (
            <PersonaAvatar key={p.id} persona={p} size="sm" active />
          ))}
        </div>
      </div>
    </div>
  );
}

function CommentVisual({ dark }: { dark: boolean }) {
  const james = PERSONAS.denise;
  return (
    <div className="w-full max-w-xs">
      {/* Mock post */}
      <div className={`rounded-2xl p-4 mb-2 ${dark ? 'bg-gray-800' : 'bg-gray-50'} border ${dark ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">R</div>
          <span className={`text-xs font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'}`}>@realtruth_now</span>
        </div>
        <p className={`text-xs leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
          BREAKING: the report is being SUPPRESSED. Wake up.
        </p>
      </div>

      {/* Chorus comment */}
      <div
        className="rounded-2xl p-4"
        style={{
          background: dark
            ? 'linear-gradient(135deg, rgba(46,16,101,0.5), rgba(30,27,75,0.6))'
            : 'linear-gradient(135deg, rgba(237,233,254,0.7), rgba(245,243,255,0.9))',
          border: `1px solid ${dark ? 'rgba(109,40,217,0.3)' : 'rgba(167,139,250,0.3)'}`,
        }}
      >
        <div className="flex items-start gap-2">
          <PersonaAvatar persona={james} size="sm" active />
          <div>
            <p className={`text-xs font-semibold mb-1 ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
              Denise · Mentor
            </p>
            <p className={`text-xs leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              The word 'suppressed' is doing a lot of work here...
            </p>
            <p className={`text-xs mt-2 italic ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              only you can see this
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonaChoiceVisual({
  dark,
  chosen,
  onChoose,
}: {
  dark: boolean;
  chosen: PersonaId;
  onChoose: (id: PersonaId) => void;
}) {
  return (
    <div className="w-full flex flex-col gap-3">
      {PERSONA_ORDER.map(id => {
        const p = PERSONAS[id];
        const isActive = chosen === id;
        return (
          <button
            key={id}
            onClick={() => onChoose(id)}
            className="w-full text-left rounded-2xl p-4 transition-all duration-200"
            style={{
              background: isActive
                ? dark
                  ? `${p.color}22`
                  : `${p.color}11`
                : dark
                ? 'rgba(255,255,255,0.04)'
                : 'rgba(0,0,0,0.03)',
              border: `2px solid ${isActive ? p.color : dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
              transform: isActive ? 'scale(1.01)' : 'scale(1)',
            }}
          >
            <div className="flex items-center gap-3">
              <PersonaAvatar persona={p} size="md" active={isActive} />
              <div>
                <div className="flex items-center gap-2">
                  <span className={`font-semibold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{p.name}</span>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${p.color}22`,
                      color: p.color,
                    }}
                  >
                    {p.role}
                  </span>
                </div>
                <p className={`text-xs mt-0.5 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{p.tagline}</p>
              </div>
              {isActive && (
                <div className="ml-auto">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: p.color }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

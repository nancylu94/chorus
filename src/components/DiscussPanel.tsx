import { useState, useEffect, useRef } from 'react';
import { PERSONAS, SUGGESTED_PROMPTS, PersonaId, Persona } from '../data/personas';
import PersonaAvatar from './PersonaAvatar';

interface Props {
  activePersona: PersonaId;
  onClose: () => void;
  darkMode: boolean;
  isDesktop: boolean;
}

interface Message {
  id: string;
  role: 'persona' | 'user';
  text: string;
}

export default function DiscussPanel({ activePersona, onClose, darkMode, isDesktop }: Props) {
  const persona = PERSONAS[activePersona];
  const dark = darkMode;

  const [messages, setMessages] = useState<Message[]>([
    { id: 'opening', role: 'persona', text: persona.openingMessage },
  ]);
  const [usedPrompts, setUsedPrompts] = useState<Set<string>>(new Set());
  const [animIn, setAnimIn] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setAnimIn(true));
  }, []);

  // Reset when persona changes
  useEffect(() => {
    setMessages([{ id: 'opening', role: 'persona', text: persona.openingMessage }]);
    setUsedPrompts(new Set());
  }, [activePersona, persona.openingMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handlePrompt = (promptId: keyof Persona['promptReplies'], label: string) => {
    const reply = persona.promptReplies[promptId];
    setUsedPrompts(prev => new Set([...prev, promptId]));
    setMessages(prev => [
      ...prev,
      { id: `user-${promptId}`, role: 'user', text: label },
      { id: `reply-${promptId}`, role: 'persona', text: reply },
    ]);
  };

  const remainingPrompts = SUGGESTED_PROMPTS.filter(p => !usedPrompts.has(p.id));

  const panelStyle: React.CSSProperties = isDesktop
    ? {
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100dvh',
        width: 380,
        transform: animIn ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-8px 0 32px rgba(0,0,0,0.18)',
      }
    : {
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '80dvh',
        maxHeight: '80dvh',
        borderRadius: '20px 20px 0 0',
        transform: animIn ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 -8px 32px rgba(0,0,0,0.18)',
      };

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 49,
          opacity: animIn ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        style={{
          ...panelStyle,
          background: dark ? '#111827' : '#ffffff',
          color: dark ? '#f9fafb' : '#111827',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Handle bar (mobile) */}
        {!isDesktop && (
          <div className="flex justify-center pt-3 pb-1">
            <div
              className="w-10 h-1 rounded-full"
              style={{ background: dark ? '#374151' : '#d1d5db' }}
            />
          </div>
        )}

        {/* Header */}
        <div
          className="px-4 py-3 flex items-center gap-3 border-b"
          style={{ borderColor: dark ? '#1f2937' : '#f3f4f6' }}
        >
          <PersonaAvatar persona={persona} size="md" active />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">{persona.name}</span>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ background: `${persona.color}20`, color: persona.color }}
              >
                {persona.role}
              </span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: dark ? '#6b7280' : '#9ca3af' }}>
              Private conversation · only you can see this
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{
              background: dark ? '#1f2937' : '#f3f4f6',
              color: dark ? '#9ca3af' : '#6b7280',
            }}
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-hide">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}
            >
              {msg.role === 'persona' && (
                <PersonaAvatar persona={persona} size="sm" active />
              )}
              <div
                className="max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
                style={
                  msg.role === 'persona'
                    ? {
                        background: dark
                          ? 'rgba(255,255,255,0.06)'
                          : '#f3f4f6',
                        color: dark ? '#e5e7eb' : '#374151',
                        borderBottomLeftRadius: 6,
                      }
                    : {
                        background: '#1d9bf0',
                        color: '#fff',
                        borderBottomRightRadius: 6,
                      }
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Suggested prompts */}
        {remainingPrompts.length > 0 && (
          <div
            className="px-4 py-3 border-t"
            style={{ borderColor: dark ? '#1f2937' : '#f3f4f6' }}
          >
            <p className="text-xs font-medium mb-2.5" style={{ color: dark ? '#6b7280' : '#9ca3af' }}>
              Suggested
            </p>
            <div className="flex flex-col gap-2">
              {remainingPrompts.map(p => (
                <button
                  key={p.id}
                  onClick={() => handlePrompt(p.id, p.label)}
                  className="text-left text-sm px-3.5 py-2.5 rounded-xl transition-colors"
                  style={{
                    background: dark ? 'rgba(255,255,255,0.05)' : '#f9fafb',
                    color: dark ? '#d1d5db' : '#374151',
                    border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : '#e5e7eb'}`,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = dark
                      ? 'rgba(255,255,255,0.09)'
                      : '#f3f4f6';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = dark
                      ? 'rgba(255,255,255,0.05)'
                      : '#f9fafb';
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

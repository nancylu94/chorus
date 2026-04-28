import { useState, useEffect, useRef } from 'react';
import { PERSONAS, PERSONA_ORDER, PersonaId, Persona } from '../data/personas';
import {
  FILLER_POSTS_BEFORE,
  POLARIZING_POST,
  CALMER_POST,
  FILLER_POSTS_AFTER,
  FeedPost,
} from '../data/feedPosts';
import PersonaAvatar from './PersonaAvatar';
import DiscussPanel from './DiscussPanel';

interface Props {
  activePersona: PersonaId;
  setActivePersona: (id: PersonaId) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Feed({ activePersona, setActivePersona, darkMode, toggleDarkMode }: Props) {
  const [threadShifted, setThreadShifted] = useState(false);
  const [shifting, setShifting] = useState(false);
  const [discussOpen, setDiscussOpen] = useState(false);
  const [commentKey, setCommentKey] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const dark = darkMode;

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Fade comment on persona switch
  const prevPersona = useRef(activePersona);
  useEffect(() => {
    if (prevPersona.current !== activePersona) {
      setCommentKey(k => k + 1);
      prevPersona.current = activePersona;
    }
  }, [activePersona]);

  const handleShift = () => {
    if (threadShifted || shifting) return;
    setShifting(true);
    setTimeout(() => {
      setThreadShifted(true);
      setShifting(false);
    }, 400);
  };

  const persona = PERSONAS[activePersona];

  return (
    <div
      className={`min-h-dvh ${dark ? 'bg-black text-white' : 'bg-white text-gray-900'}`}
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >
      {/* Top bar */}
      <TopBar
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        darkMode={dark}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Feed column */}
      <div className="max-w-[600px] mx-auto">
        {/* Filler before */}
        {FILLER_POSTS_BEFORE.map(post => (
          <PostCard key={post.id} post={post} dark={dark} />
        ))}

        {/* Polarizing / calmer post */}
        <div className="relative overflow-hidden">
          {!threadShifted && (
            <div className={shifting ? 'thread-exit' : ''}>
              <PostCard post={POLARIZING_POST} dark={dark} badge={POLARIZING_POST.badge} />
              {/* Chorus comment block */}
              <ChorusComment
                key={commentKey}
                persona={persona}
                dark={dark}
                onShift={handleShift}
                onDiscuss={() => setDiscussOpen(true)}
                shifting={shifting}
              />
            </div>
          )}
          {threadShifted && (
            <div className="thread-enter">
              <CalmPostCard post={CALMER_POST} dark={dark} />
            </div>
          )}
        </div>

        {/* Filler after */}
        {FILLER_POSTS_AFTER.map(post => (
          <PostCard key={post.id} post={post} dark={dark} />
        ))}

        {/* Bottom padding */}
        <div className="h-20" />
      </div>

      {/* Discuss panel */}
      {discussOpen && (
        <DiscussPanel
          activePersona={activePersona}
          onClose={() => setDiscussOpen(false)}
          darkMode={dark}
          isDesktop={isDesktop}
        />
      )}
    </div>
  );
}

/* ── Top bar ── */
function TopBar({
  activePersona,
  setActivePersona,
  darkMode,
  toggleDarkMode,
}: {
  activePersona: PersonaId;
  setActivePersona: (id: PersonaId) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}) {
  const dark = darkMode;
  return (
    <div
      className={`sticky top-0 z-40 flex items-center justify-between px-4 py-3 border-b ${dark ? 'bg-black/90 border-gray-800' : 'bg-white/90 border-gray-200'}`}
      style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
    >
      {/* Logo */}
      <span
        className="text-lg font-bold tracking-tight"
        style={{ fontFamily: 'Inter, sans-serif', color: '#1d9bf0' }}
      >
        chorus
      </span>

      <div className="flex items-center gap-3">
        {/* Persona toggle */}
        <div className="flex items-center gap-1.5">
          {PERSONA_ORDER.map(id => {
            const p = PERSONAS[id];
            const isActive = id === activePersona;
            return (
              <PersonaAvatar
                key={id}
                persona={p}
                size="sm"
                active={isActive}
                dimmed={!isActive}
                onClick={() => setActivePersona(id)}
              />
            );
          })}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${dark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          aria-label="Toggle dark mode"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </div>
  );
}

/* ── Chorus comment ── */
function ChorusComment({
  persona,
  dark,
  onShift,
  onDiscuss,
  shifting,
}: {
  persona: Persona;
  dark: boolean;
  onShift: () => void;
  onDiscuss: () => void;
  shifting: boolean;
}) {
  return (
    <div
      className="mx-3 mb-1 rounded-2xl p-4 fade-in-up"
      style={{
        fontFamily: 'Inter, sans-serif',
        background: dark
          ? 'linear-gradient(135deg, rgba(46,16,101,0.45) 0%, rgba(17,24,39,0.6) 100%)'
          : 'linear-gradient(135deg, rgba(237,233,254,0.65) 0%, rgba(245,243,255,0.85) 100%)',
        border: `1px solid ${dark ? 'rgba(109,40,217,0.28)' : 'rgba(167,139,250,0.3)'}`,
      }}
    >
      {/* Persona header */}
      <div className="flex items-start gap-3 mb-3">
        <PersonaAvatar persona={persona} size="sm" active />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-sm font-semibold ${dark ? 'text-gray-100' : 'text-gray-800'}`}>
              {persona.name}
            </span>
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ background: `${persona.color}22`, color: persona.color }}
            >
              {persona.role}
            </span>
          </div>
          {/* Comment text */}
          <p
            className={`text-sm leading-relaxed mt-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}
            style={{ transition: 'opacity 0.25s ease' }}
          >
            {persona.inlineComment}
          </p>
          <p className={`text-xs mt-2 italic ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            only you can see this
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={onShift}
          disabled={shifting}
          className="flex-1 min-w-0 py-2 px-3 rounded-xl text-sm font-medium transition-all text-center"
          style={{
            background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)',
            color: dark ? '#e5e7eb' : '#374151',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            opacity: shifting ? 0.5 : 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          Shift to calmer thread →
        </button>
        <button
          onClick={onDiscuss}
          className="flex-1 min-w-0 py-2 px-3 rounded-xl text-sm font-semibold transition-all text-center"
          style={{
            background: persona.color,
            color: '#fff',
            border: 'none',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          Discuss with Chorus
        </button>
      </div>
    </div>
  );
}

/* ── Standard feed post ── */
function PostCard({ post, dark, badge }: { post: FeedPost; dark: boolean; badge?: string }) {
  return (
    <article
      className={`px-4 pt-4 pb-3 border-b ${dark ? 'border-gray-800' : 'border-gray-100'} transition-colors`}
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold"
          style={{ background: post.avatarColor }}
        >
          {post.avatarInitials}
        </div>

        <div className="flex-1 min-w-0">
          {/* Author row */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>
              {post.displayName}
            </span>
            {post.verified && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#1d9bf0">
                <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1.01-2.52-1.27-3.91-.81C14.67 2.88 13.43 2 12 2c-1.43 0-2.67.88-3.34 2.19C7.27 3.73 5.76 3.99 4.75 5 3.74 6.01 3.48 7.52 3.94 8.91 2.63 9.58 1.75 10.82 1.75 12c0 1.43.88 2.67 2.19 3.34-.46 1.39-.2 2.9.81 3.91 1.01 1.01 2.52 1.27 3.91.81C9.33 21.12 10.57 22 12 22c1.43 0 2.67-.88 3.34-2.19 1.39.46 2.9.2 3.91-.81 1.01-1.01 1.27-2.52.81-3.91 1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
              </svg>
            )}
            <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              {post.handle} · {post.time}
            </span>
            {badge && (
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full ml-auto"
                style={{ background: '#1d9bf010', color: '#1d9bf0', border: '1px solid #1d9bf033' }}
              >
                {badge}
              </span>
            )}
          </div>

          {/* Content */}
          <p className={`text-sm mt-1.5 leading-relaxed ${dark ? 'text-gray-100' : 'text-gray-800'} ${post.id === 'polarizing' ? 'font-medium' : ''}`}>
            {post.content}
          </p>

          {/* Image placeholder */}
          {post.image && (
            <div
              className={`mt-3 rounded-2xl h-40 flex items-center justify-center ${dark ? 'bg-gray-800' : 'bg-gray-100'}`}
            >
              <span className={`text-3xl`}>
                {post.image === 'cookies' ? '🍪' : '📸'}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className={`flex items-center justify-between mt-3 max-w-[300px] ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            <ActionBtn icon={<ReplyIcon />} count={post.replies} />
            <ActionBtn icon={<RepostIcon />} count={post.reposts} />
            <ActionBtn icon={<LikeIcon />} count={post.likes} />
            <ActionBtn icon={<ViewsIcon />} count={post.views} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── Calmer thread card ── */
function CalmPostCard({ post, dark }: { post: FeedPost; dark: boolean }) {
  return (
    <article
      className={`border-b ${dark ? 'border-gray-800' : 'border-gray-100'}`}
    >
      {/* Shift indicator */}
      <div
        className="px-4 py-2 flex items-center gap-2 text-xs font-medium"
        style={{ color: '#1d9bf0', borderBottom: `1px solid ${dark ? 'rgba(29,155,240,0.15)' : 'rgba(29,155,240,0.12)'}` }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
        Calmer thread — shifted by Chorus
      </div>
      <div className="px-4 pt-4 pb-3">
        <div className="flex gap-3">
          <div
            className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold"
            style={{ background: post.avatarColor }}
          >
            {post.avatarInitials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{post.displayName}</span>
              {post.verified && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#1d9bf0">
                  <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1.01-2.52-1.27-3.91-.81C14.67 2.88 13.43 2 12 2c-1.43 0-2.67.88-3.34 2.19C7.27 3.73 5.76 3.99 4.75 5 3.74 6.01 3.48 7.52 3.94 8.91 2.63 9.58 1.75 10.82 1.75 12c0 1.43.88 2.67 2.19 3.34-.46 1.39-.2 2.9.81 3.91 1.01 1.01 2.52 1.27 3.91.81C9.33 21.12 10.57 22 12 22c1.43 0 2.67-.88 3.34-2.19 1.39.46 2.9.2 3.91-.81 1.01-1.01 1.27-2.52.81-3.91 1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
                </svg>
              )}
              <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                {post.handle} · {post.time}
              </span>
              {post.badge && (
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full ml-auto"
                  style={{ background: '#10b98110', color: '#10b981', border: '1px solid #10b98133' }}
                >
                  {post.badge}
                </span>
              )}
            </div>
            <p className={`text-sm mt-1.5 leading-relaxed ${dark ? 'text-gray-100' : 'text-gray-800'}`}>
              {post.content}
            </p>
            <p
              className="text-xs mt-1.5 font-medium"
              style={{ color: '#10b981' }}
            >
              147 replies · most adding context
            </p>
            <div className={`flex items-center justify-between mt-3 max-w-[300px] ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              <ActionBtn icon={<ReplyIcon />} count={post.replies} />
              <ActionBtn icon={<RepostIcon />} count={post.reposts} />
              <ActionBtn icon={<LikeIcon />} count={post.likes} />
              <ActionBtn icon={<ViewsIcon />} count={post.views} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── Shared icon action button ── */
function ActionBtn({ icon, count }: { icon: React.ReactNode; count?: string }) {
  return (
    <button className="flex items-center gap-1 hover:text-[#1d9bf0] transition-colors group">
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      {count && <span className="text-xs">{count}</span>}
    </button>
  );
}

/* ── SVG Icons ── */
function ReplyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function RepostIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}
function LikeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function ViewsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

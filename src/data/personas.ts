export type PersonaId = 'denise' | 'amon' | 'nancy';

export interface Persona {
  id: PersonaId;
  name: string;
  role: string;
  tagline: string;
  /** CSS hex color for avatar ring and accents */
  color: string;
  /** Tailwind-safe inline style color */
  initials: string;
  inlineComment: string;
  openingMessage: string;
  promptReplies: {
    whatInReport: string;
    whyConvincing: string;
    shouldRepost: string;
  };
}

export const SUGGESTED_PROMPTS: { id: keyof Persona['promptReplies']; label: string }[] = [
  { id: 'whatInReport', label: "What's actually in the report?" },
  { id: 'whyConvincing', label: 'Why does this stuff feel so convincing?' },
  { id: 'shouldRepost', label: 'Should I repost the original?' },
];

export const PERSONAS: Record<PersonaId, Persona> = {
  denise: {
    id: 'denise',
    name: 'Denise',
    role: 'Mentor',
    tagline: 'Calm, measured, finds the primary source.',
    color: '#1e3a5f',
    initials: 'D',
    inlineComment:
      "The word 'suppressed' is doing a lot of work here — IPCC reports are publicly available and peer-reviewed. Nothing in this framing points to actual evidence of suppression. Happy to pull the primary source if you want to read the actual findings.",
    openingMessage:
      "Hey — I took a look at this post. There's a pattern worth noticing: the framing creates urgency without offering any verifiable claims. Want me to walk you through what the IPCC report actually says, section by section?",
    promptReplies: {
      whatInReport:
        "The report covers projected temperature increases, sea level data, and regional risk assessments. The latest chapter adds granularity on tipping points — detailed work, not hidden work. I can break down the key findings if that's useful.",
      whyConvincing:
        "The post uses a suppression narrative, which bypasses evidence-checking by framing skepticism as part of the cover-up. It's a recognizable pattern — the fact that you're pausing to ask is the right instinct.",
      shouldRepost:
        "I'd hold off — not because the climate issue isn't real, it is, but because this specific post misleads about what's actually in the report. If you want to share something substantive on this, I can help you find a cleaner source.",
    },
  },

  amon: {
    id: 'amon',
    name: 'Amon',
    role: 'Edge',
    tagline: 'Sharp, skeptical, challenges your reasoning.',
    color: '#c45c26',
    initials: 'A',
    inlineComment:
      "Suppressed by whom, exactly? If you can't name the actor doing the suppressing, the claim falls apart on contact. I'm skeptical of this framing — and skeptical of anyone telling you to 'wake up' without showing receipts.",
    openingMessage:
      "Before we go further — what would it take for you to conclude this post was wrong? If the answer is 'nothing,' that's worth sitting with before we talk about what's actually in the report.",
    promptReplies: {
      whatInReport:
        "It's a large technical document. The gist: warming is accelerating, we have windows to act, regional impacts vary. The so-called 'suppressed version' in this post doesn't exist — that's the entire problem with the framing.",
      whyConvincing:
        "Because your brain is wired to respond to betrayal narratives faster than it responds to evidence. That's not a character flaw — it's just how attention works. This post is exploiting that, intentionally or not.",
      shouldRepost:
        "No. Amplifying a bad-faith claim — even with a disclaimer — still amplifies it. If you actually care about the climate issue, this post is noise. It muddies the signal on something that's genuinely real.",
    },
  },

  nancy: {
    id: 'nancy',
    name: 'Nancy',
    role: 'Peer',
    tagline: 'Warm, casual — talks like a close friend texting you.',
    color: '#5a8a6a',
    initials: 'N',
    inlineComment:
      "okay so I looked at this account and it posts like 30 times a day and everything is BREAKING or SUPPRESSED 😬 that doesn't really track. do you want to talk through what's actually in the report? I can make it way less stressful.",
    openingMessage:
      "hey! so this one got me a little too at first — that 'suppressed' framing is specifically designed to make you feel like you're in on something. what's going on for you with this? like are you just annoyed, or actually worried about it?",
    promptReplies: {
      whatInReport:
        "so honestly it's not great news but it's not apocalypse-tomorrow either. the scientists are pretty clear about what's happening and what we can still do. wanna read the actual summary together? it's more readable than you'd think.",
      whyConvincing:
        "because it's telling you that you see something others don't — and that feeling is genuinely compelling. it's also kind of a flag though? like whenever something makes me feel like I'm in on a secret I try to slow way down.",
      shouldRepost:
        "hmm I wouldn't, just because it would stress people out without giving them anything useful. if you want to share something real about this, I can help you find something that actually holds up.",
    },
  },
};

export const PERSONA_ORDER: PersonaId[] = ['denise', 'amon', 'nancy'];

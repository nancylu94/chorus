# Build CHORUS demo — interactive prototype

I'm building a clickable demo of a product called **Chorus** to show investors. Chorus is a "synthetic social layer" — an LLM-powered group of AI personas that lives inside a user's existing social feed and privately mediates polarizing or low-quality content. Think of it as a friend group that whispers in your ear while you scroll.

This demo simulates Chorus running on top of an **X/Twitter-style feed**. It's a clickable prototype — no real LLM calls, all responses are hardcoded.

## Scope of this demo

The demo focuses on one UX mechanic — **Thread Stream** — shown end-to-end:

1. **Onboarding** — quick intro that introduces the user to their three Chorus personas
2. **Settings screen** — user can see/configure their three personas before entering the feed
3. **Feed view** — X/Twitter-style timeline with one polarizing post about a climate/IPCC report
4. **Private Chorus comment** — beneath the polarizing post, the active persona has left a private "only you can see" comment offering context
5. **Thread Shift** — the user can tap a "shift to a calmer thread" button that swaps the post for an adjacent, more constructive thread (a climate scientist walking through the actual IPCC findings)
6. **Discuss with Chorus** — the user can open a private 1:1 chat with the active persona to talk through the post

The user can **toggle between three personas** at any point, and the private comment + chat tone changes based on which persona is active.

## The three personas (hardcoded)

- **James — Mentor.** Calm, measured, sources things. Lowercase-ish, plain language, never preachy. Avatar color: deep navy.
- **Kai — Edge.** Sharp, skeptical, challenges your reasoning. Drier, a bit blunt, but never hostile. Avatar color: burnt orange.
- **Sarah — Peer.** Warm, casual, talks like a close friend texting you. Uses contractions, occasional lowercase. Avatar color: sage green.

Each persona has a distinct voice — write hardcoded responses for each one for: (a) the inline comment under the polarizing post, (b) the opening message in the "Discuss with Chorus" chat, and (c) 2–3 follow-up replies if the user taps suggested prompts.

## The feed scenario (hardcoded)

**Polarizing post (default visible):**
- Author: `@realtruth_now` · 2m
- "BREAKING: nobody is talking about how the new climate report is being SUPPRESSED. They don't want you to see what's actually in it. Wake up."
- 12.4K reposts, trending badge

**Calmer adjacent thread (revealed after Thread Shift):**
- Author: `Dr. R. Ahmed` · climate scientist · Stanford · 2h
- "Walking through the actual findings of the new IPCC chapter, section by section. Happy to take questions in replies — let's read it together rather than react to headlines."
- 147 replies · "most adding context"

Include 3–4 other neutral filler posts in the feed (sports, a recipe, a tech news headline, a friend's photo) so the polarizing post sits in a realistic timeline rather than alone.

## Design direction

This is a pitch demo — it needs to look polished, not like a hackathon prototype. Specific requirements:

- **Two visual layers**: the X/Twitter feed itself should look authentically platform-native (clean white/dark mode, typical X typography, blue accent for buttons, repost/like/reply icons). The Chorus elements layered on top should feel **distinct but native** — private comments use a subtle tinted background (light cream or pale lavender), persona avatars are circular with a thin colored ring matching their persona color, and any Chorus UI uses a slightly different typeface or weight to read as "the layer, not the platform."
- **Persona toggle** in the top-right of the feed — three small avatar circles, the active one has a filled ring, the others are dimmed. Tapping switches which persona's voice is showing throughout the UI.
- **Smooth transitions** when switching personas (the inline comment text fades/swaps), and when the Thread Shift happens (the polarizing post collapses with a short animation and the calmer thread expands in its place).
- **"Only you can see this"** label is subtle but always visible on Chorus comments — small italic text, muted color.
- Dark mode and light mode both supported, toggleable.

## Tech stack

You decide. Pick whatever gets a polished, responsive (mobile + desktop) result fastest with the least friction. No backend needed — all state is client-side and all responses are hardcoded. Prioritize: looks great, works smoothly, easy to deploy to Vercel/Netlify for sharing a link with investors.

If you choose a build tool, set it up so I can run `npm install && npm run dev` to see it locally.

## Onboarding flow (specific)

Three short screens, swipeable on mobile, with clean typography and one illustration or visual element per screen:

1. **"Meet your Chorus."** — One-sentence framing: "Three voices, in your feed with you. Privately."
2. **"They speak only to you."** — Show a mock screenshot of a private comment under a feed post. One line: "Context, not censorship."
3. **"Choose who's loudest today."** — Introduce James, Kai, Sarah with name, role tag (Mentor / Edge / Peer), and one-sentence personality. User picks a default active persona to enter the demo.

Skip button visible throughout. After onboarding, user lands on the Settings screen briefly (which shows the three personas configured), then taps "Enter feed."

## Settings screen (specific)

- Header: "Your Chorus"
- Three persona cards stacked (or in a row on desktop), each showing avatar, name, role, one-line personality, and a toggle for "Active in feed" (all three on by default).
- A small "Mentor mode" toggle on each card (per the deck — any persona can enter mentor mode; this is a UI placeholder, doesn't need to do anything functional in the demo).
- "Enter feed" button at the bottom.

## Feed screen (specific)

- Sticky top bar: app logo (use "Chorus" wordmark, simple sans-serif), persona toggle (three avatars) on the right, dark/light mode toggle.
- Feed posts scroll vertically.
- The polarizing post is the second or third item in the feed (not first — let the user scroll past one neutral post to encounter it naturally).
- Beneath the polarizing post, a Chorus comment block is always present with the active persona's avatar, name, role tag, and message. Italic muted "only you can see this" label below.
- Two action buttons under the Chorus comment: **"Shift to calmer thread →"** and **"Discuss with Chorus"**.
- Tapping Shift triggers the swap animation and the calmer Ahmed thread takes the post's slot.
- Tapping Discuss opens a slide-up panel (mobile) or right-side drawer (desktop) with a 1:1 chat with the active persona — preloaded with the persona's opening message and 3 suggested user prompts as tappable chips. Each chip reveals a hardcoded reply.

## Persona response content

Write the hardcoded copy for each persona for:

**Inline comment under the polarizing post (one per persona, ~2 sentences each):**
- James (Mentor): factual, calm, points at the framing pattern, offers to share the primary source.
- Kai (Edge): skeptical of both sides, questions the "suppression" framing directly, asks what evidence would actually change the user's mind.
- Sarah (Peer): warm, doesn't lecture, gently flags that the account looks like a bot and asks if the user wants to talk about why this stuff feels true.

**Opening message in Discuss with Chorus chat (one per persona, ~2–3 sentences):**
- Match each persona's voice. James opens with offered structure, Kai opens with a sharp question, Sarah opens with a check-in.

**3 suggested user prompts** (same prompts for all personas, but each persona answers differently):
1. "What's actually in the report?"
2. "Why does this stuff feel so convincing?"
3. "Should I repost the original?"

For each of the 9 resulting persona+prompt combinations, write a hardcoded ~3–4 sentence reply that stays in the persona's voice.

## What good looks like

When this is done, I should be able to:
- Load the URL, walk through onboarding in under 30 seconds.
- See a believable X-style feed with one charged post.
- Toggle between three personas and watch the private comment under that post change voice.
- Tap "Shift" and see the post visually collapse and a calmer thread replace it.
- Tap "Discuss" and have a short, voice-distinct conversation with each persona.
- Switch dark/light mode and have everything still look great.
- Open it on my phone and have it feel like a real app.

## Deliverables

1. A working repo I can `npm run dev` (or equivalent) and view locally.
2. A README with: how to run it, how to deploy to Vercel/Netlify, and a list of every hardcoded copy file so I can edit voices later.
3. All persona copy in a single file (e.g., `personas.ts` or `personas.json`) so I can tweak voices without hunting through components.

Build the whole thing. Ask me before making major architectural decisions, but otherwise use your judgment on visual details and ship a complete, polished v1.

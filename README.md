# Chorus — Interactive Demo

A clickable pitch demo for Chorus, a synthetic social layer that privately mediates polarizing content inside a social feed.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Works on mobile — open the local IP shown in the terminal (run `npm run dev -- --host` to expose on your network).

## Deployment

### Push to GitHub

```bash
# Inside the chorus/ folder
git init
git add .
git commit -m "Initial commit"
```

Then create a new repo at github.com/new (name it `chorus` or anything you like), and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Deploy on Vercel

1. Go to **vercel.com/new**
2. Click **"Import Git Repository"** and select the repo you just pushed
3. **No build settings needed** — Vercel auto-detects Vite and the `vercel.json` in this repo sets everything correctly
4. Click **Deploy**

Your live URL appears on the Vercel dashboard the moment the build finishes (usually under 60 seconds). It looks like `https://chorus-xxxx.vercel.app`.

Every future `git push` to `main` will trigger an automatic re-deploy.

## Hardcoded copy files

All investor-facing copy lives in two files:

| File | What's in it |
|------|-------------|
| `src/data/personas.ts` | All three persona voices — inline comments, opening chat messages, and all 9 prompt replies (3 personas × 3 suggested prompts). Edit this file to tweak tone, length, or framing without touching any component. |
| `src/data/feedPosts.ts` | The polarizing post, the calmer thread, and all filler posts (sports, recipe, tech, photo). Edit handles, timestamps, like counts, and post copy here. |

### Persona copy structure (`src/data/personas.ts`)

Each persona has:
- `inlineComment` — shown beneath the polarizing post in the feed
- `openingMessage` — first message in the Discuss with Chorus chat
- `promptReplies.whatInReport` — reply to "What's actually in the report?"
- `promptReplies.whyConvincing` — reply to "Why does this stuff feel so convincing?"
- `promptReplies.shouldRepost` — reply to "Should I repost the original?"

### Personas

| Name | Role | Color |
|------|------|-------|
| Denise | Mentor | Deep navy `#1e3a5f` |
| Amon | Edge | Burnt orange `#c45c26` |
| Nancy | Peer | Sage green `#5a8a6a` |

## Tech stack

- Vite 4 + React 18 + TypeScript
- Tailwind CSS v3 (dark mode via `class` strategy)
- No backend, no external API calls — all state is client-side

## Note on Windows ARM64

If you hit a Rollup native module error on Windows, this project is already pinned to Vite 4 (which uses the pure-JS Rollup 3) to avoid that issue.

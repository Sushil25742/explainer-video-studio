---
name: roblox-story-shorts
description: >
  Make original vertical 9:16 "In this world..." Roblox story Shorts acted out
  inside Roblox Studio: idea and script approval, voice-first timing, reusable
  cast and world, Luau animation and camera, OBS 60 FPS capture, ffmpeg crop,
  captions, music, loudness and upload pack. Use when the user asks for a Roblox
  story Short, an "In this world / In this town" style video, or setting up
  Antigravity / Claude Code with Roblox Studio MCP and Forge for story videos.
  Not for publishing a playable game, copying another creator's story, or
  creating accounts / entering passwords for the user.
---

# Roblox Story Shorts

An original workflow skill written for Sushil Kumar Sah. It teaches an AI agent
how to produce a short, narrated story that is *performed* by blocky characters
inside a real Roblox place, then recorded and finished as a vertical video.
Nothing here is copied from any other creator's skill file; public sources that
inspired the route are credited at the end.

## 1. What the format is, and why it holds attention

A Roblox story Short is a 30–60 second vertical video with four ingredients:

1. **A one-sentence world rule as the hook.** The narration opens with a line
   like "In this world, everyone can see how many lies you have told." The rule
   is strange, instantly understandable, and promises a payoff: the viewer
   stays to see what the rule does to one specific person.
2. **One character the rule hurts or helps.** A named kid, a new student, a
   shopkeeper — someone ordinary enough that the viewer projects onto them.
3. **Escalation in beats, not scenes.** Every 5–8 seconds something changes:
   a reveal, a choice, a reversal. No beat may simply repeat the last one.
4. **A twist or a moral landing in the final 5 seconds**, ideally one that
   re-reads the opening rule ("...so he stopped counting other people's
   numbers, and his own finally went down").

Why it retains: the hook creates an open question in the first 2 seconds, the
rule makes every beat predictable in *kind* but not in *outcome*, captions let
it work muted, and the blocky Roblox look reads clearly at phone size. The
format fails when the rule is vague ("in this world, magic exists"), when the
script explains instead of showing, or when the ending is just "and he was
happy" with no turn.

### Story skeleton (write to this, then vary it)

| Time | Beat | Job |
|---|---|---|
| 0–3s | Hook: the world rule, stated plainly | Open the question |
| 3–10s | Meet the lead; the rule touches them personally | Make it matter |
| 10–25s | Two escalations: a problem, then a worse version of it | Raise stakes |
| 25–40s | A choice: the lead acts, pays a cost, or refuses | Character |
| 40–55s | Twist / payoff that re-reads the rule | Close the question |
| Last 2s | One-line echo of the hook, changed | Loop-friendly ending |

Target **120–160 spoken words** for ~45–60 seconds at a natural narration pace
(roughly 2.5 words/second). Shorter is better than padded: a tight 35-second
story beats a flabby 60-second one.

Rules for originality: invent the rule, the characters and the twist yourself.
Do not retell a story from another channel, do not reuse their character names,
worlds or thumbnails, and do not present anyone else's skill or assets as your
own. A shared *format* ("In this world...") is a genre; a shared *script* is
copying.

## 2. Prerequisites — honest free / paid labels

> **Sushil's Mac: Antigravity already installed (31 Dec 2026)** — do not
> ask him to install it again; only Roblox Studio + OBS may still be
> needed there. Muse cannot control desktop Antigravity or Roblox Studio
> through his Chrome browser; browser access is for web pages like Roblox
> signup only, and the desktop apps must be opened/approved by him.

| Item | Cost | Notes |
|---|---|---|
| Roblox account | Free | Created and verified **by the user only**. The agent never creates accounts, never asks for or types passwords, date of birth, or codes. |
| Roblox Studio | Free | **Windows or macOS only. There is no Linux build.** Download from create.roblox.com. This is the hard blocker on a Linux-only machine — use a Mac/PC for the Studio part. |
| AI agent — Route A: Google Antigravity | Free tier exists; limits change | antigravity.google/download. The route shown in the reference video. |
| AI agent — Route B: Claude Code | **Paid** (Claude Pro or higher; not in the free plan) | The route Nafay 3D's download page describes. Budget honestly; do not call this route "free". |
| Roblox Studio MCP server | Free, built into Studio | Lets the agent read/edit the open place. See setup below. |
| Forge / ForgeGUI MCP (optional) | Free tier + paid plans; **check current terms at signup** | AI-generated GUI art, thumbnails and (on paid tiers) 3D models placed into Studio. Public pages have described both "10,000 credits/month" free plans and a smaller starter-credit offer at different times — treat any number as unverified until seen on the live pricing page. Never spend credits without asking; never buy a plan. |
| Sketchfab / Creator Store assets (optional) | Many free, some paid | Only use assets whose licence allows the use; keep a note of source + licence per asset. |
| OBS Studio | Free | Records the Studio viewport at 60 FPS (Studio's own recording is ~10 FPS and looks choppy). |
| ffmpeg | Free | Crop/scale to 1080×1920, burn or mux captions, loudness-normalise. |
| Python 3.10–3.12 | Free | Helper scripts (timing, caption files, batch ffmpeg). Avoid 3.13+ if a local voice tool pins older versions. |
| Voice | Free/local possible | A local TTS voice, the user's own recorded voice, or a paid voice service the user already has. The user's own voice is the strongest originality signal. |
| Music / SFX | Free libraries exist | Use tracks licensed for the platform (e.g. YouTube Audio Library) or original/generated music. Never embed a copyrighted song. |

Time expectation, stated plainly: the first video (setup + world + cast) can
take a few hours. Once the world and cast exist and are reused, later stories
are much faster; public walkthroughs quote roughly 1–2 hours per finished
Short including recording. Do not promise a finished video in minutes.

## 3. One-time setup (user's own Mac/PC)

The agent guides and verifies; the user personally does account, install and
permission steps. Never ask for credentials.

1. **Roblox account + Studio.** User creates/verifies the account at
   roblox.com (their own details, their own password), then installs Roblox
   Studio from create.roblox.com and signs in. Open a new **Baseplate**
   place and save it as the series world (e.g. `StoryTown_v1`). Keep this
   place private/unpublished unless the user decides otherwise.
2. **Install the agent.** Antigravity from antigravity.google/download
   (Route A) and/or Claude Code (Route B, paid). Restart the agent after
   installing so it picks up new tools.
3. **Enable Studio as an MCP server.** In Studio open **Assistant**, click
   **… → Manage MCP Servers**, turn on **Enable Studio as MCP server**. Then
   in **Assistant Settings → MCP Servers → Quick connect**, turn on the agent
   being used (Antigravity and Claude Code are both supported clients).
   Restart the agent. Verify: a green indicator under "Enable Studio as MCP
   server" shows the connected client count, and the agent can list the open
   Studio window/place.
   - **Permissions warning:** connected MCP clients can read and modify
     content in places the user can open — not only the open one. Connect
     only agents the user trusts, review permission prompts instead of
     blanket-approving, and disconnect when not in use.
4. **Connect Forge (optional).** On the Forge/ForgeGUI MCP page, pick the
   agent, copy its setup message/config into the agent, sign in in the
   browser and click Allow & Connect. Verify with its connection-check tool
   and read the actual credit balance before generating anything. Placing an
   already-made asset should cost nothing; generating a new image/model
   spends credits — ask first, every time.
5. **Install this skill** (folder `roblox-story-shorts/` containing
   `SKILL.md`, one level deep):
   - Antigravity (all projects): `~/.gemini/config/skills/roblox-story-shorts/`
   - Antigravity (one project): `<project>/.agents/skills/roblox-story-shorts/`
   - Claude Code: `~/.claude/skills/roblox-story-shorts/`
   - Other agents (Codex, Cursor, Gemini CLI, OpenCode…): use that tool's
     documented skills folder (commonly `~/.agents/skills/` or a project
     `.agents/skills/`); the same `SKILL.md` format is reused, copy the whole
     folder. Restart/reload the agent and confirm the skill is listed before
     relying on it.
6. **Install OBS, ffmpeg, Python.** Verify from a terminal:
   `ffmpeg -version`, `python3 --version` (3.10–3.12 preferred). In OBS,
   create a scene capturing the Studio window (Window Capture), set output to
   1920×1080 or higher at **60 FPS**, MKV/MP4, high bitrate — quality is lost
   later in the crop, so start clean.
7. **Smoke test before any story.** Ask the agent to place one labelled part
   in the Baseplate via MCP, move the camera, and remove it again. If that
   round-trip fails, fix the connection now — not mid-video.

## 4. Per-video workflow

### Step 1 — Idea (agent proposes, user picks)
Offer 3–5 original world rules, each with: hook line, lead character, the
twist in one sentence. Reject rules that need lore to understand. The user
picks one; do not build anything yet.

### Step 2 — Script, approved before building
Write the full narration to the skeleton in §1 (120–160 words), plus a beat
list mapping each line to what is on screen (who, where, action, camera).
**Stop and get the user's approval on the script before building the world,
spending credits, or recording.** Rewriting text is free; rebuilding a world
is not.

### Step 3 — Voice first; the voice is the clock
Generate or record the narration *before* animating. Then derive word/line
timings (from the TTS tool's timestamps, a forced-alignment pass, or manual
marks in an editor) and store a timing table: `line, start, end, on-screen
action`. Every animation and camera move is scheduled against this table.
If the voice changes later, re-time — never stretch animation to fit by eye.

### Step 4 — Cast: build once, reuse forever
Create a small recurring cast (lead, friend, antagonist, background extras)
as rigs/models in the saved place, with distinct colours/outfits so viewers
recognise them instantly. Save outfits as reusable models. Check the rig
type the place uses; if characters fall apart or joints misbehave during
animation, check the Avatar joint/upgrade setting for the place (some public
workflows set `AvatarJointUpgrade = Disabled` for classic rigs — verify what
your place actually needs rather than copying a setting blindly). Original
characters only: no copied avatars, no famous usernames, no branded outfits.

### Step 5 — World: one reusable set, dressed per story
Build one compact town/set (street, school front, shop, park corner, bedroom)
sized for a vertical crop: tall framing, action near the centre column, no
important detail at the far left/right edges that the 9:16 crop will cut.
Reuse the same set across stories and re-dress it (props, signs, lighting,
time of day) instead of generating a new world each time — this is the main
credit and time saver. Generate new Forge/Sketchfab assets only for a prop
the story truly needs, with permission, and log source + licence.

### Step 6 — Animation and camera (Luau-driven, timed to voice)
Drive the performance with a Luau timeline script keyed to the timing table:
character walks/turns/gestures (tweens, simple procedural bobbing, emotes if
available), prop moves, lighting changes, and a scripted camera (slow push-ins,
pans between speakers, one reveal move). Keep moves smooth and readable;
avoid fast spins. Frame for 9:16 from the start: preview with a vertical
safe-area in mind, keep heads and captions clear of each other. Test with
Play in Studio and watch the whole take before recording.

### Step 7 — Record with OBS at 60 FPS
Studio's built-in recording runs at roughly 10 FPS — do not use it for the
final. Instead: maximise the Studio viewport, hide UI panels that are not
part of the shot, keep the Studio window **visible and uncovered** for the
whole take (a covered/minimised window can record empty or frozen frames),
press Play, and record the viewport with OBS at 60 FPS. Record a few seconds
of handles before/after. The user presses Play/record if the agent cannot;
agree who does it before starting. Keep the raw capture untouched as the
master.

### Step 8 — Edit: crop, captions, sound
With ffmpeg (or the user's editor):
- Crop/scale to **1080×1920 (9:16)**, centred on the action; check no heads
  or signs are clipped.
- Captions: word-by-word or short-phrase captions synced to the timing
  table, large, high-contrast, inside the safe area (clear of platform UI at
  bottom/right). Burn them in for Shorts; also keep a `.srt` sidecar.
- Music low under the voice, SFX only where a beat lands (soft, not harsh).
- Loudness: normalise the final mix to about **−14 LUFS** integrated with
  true-peak at or below −1 dBTP, then listen start to finish.
- Export H.264 MP4, 1080×1920, 30 or 60 FPS, plus a poster frame/thumbnail
  still from the strongest beat.

### Step 9 — QA checklist (all must pass)
- [ ] Hook rule is clear within 3 seconds, muted and with sound.
- [ ] Every line matches what is on screen; no dead air over ~1 second.
- [ ] Captions correct, synced, readable, not covered by platform UI.
- [ ] No choppy motion (recorded at 60 FPS, not Studio's ~10 FPS).
- [ ] No empty/frozen frames, no desktop, notifications or personal info.
- [ ] Characters intact (no broken joints), camera never clips through walls.
- [ ] Voice clear over music; loudness ≈ −14 LUFS; no clipping.
- [ ] Story, characters, voice and assets are original/licensed; sources logged.
- [ ] Title/description/hashtags written (Step 10); file named and backed up.

### Step 10 — Upload pack (user uploads; agent prepares)
Title: the rule or the twist, under ~50 characters, no clickbait the video
does not pay off (e.g. "In this world, lies show above your head 😳" — use
emoji sparingly and only if it fits the channel). Description: one line
restating the rule, one question to prompt comments ("What would your number
be?"), channel links the user approves. Hashtags: 3–5 relevant ones
(#roblox #robloxstory #shorts plus one story-specific tag). The agent does
not post, schedule or log in on the user's behalf unless explicitly asked
through an approved route.

## 5. Reuse system (how later videos get cheap and fast)

- **Same place file** for the series; duplicate it per story only if a story
  needs destructive set changes. Version the file (`StoryTown_v3`).
- **Cast library:** saved rigs + outfits; swap one accessory to signal a new
  role instead of building a new character.
- **Prop library:** every generated/bought prop saved once, reused free.
  Check the library before spending any credit.
- **Templates:** timing-table format, Luau timeline skeleton, OBS scene,
  ffmpeg crop/caption/loudness commands, caption style, upload-pack format.
- **Story bank:** keep approved-but-unused rules in a list so idea time is
  never the bottleneck.

## 6. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Final video looks choppy / slideshow-like | Recorded with Studio's built-in recorder (~10 FPS) | Re-record the Play session with OBS at 60 FPS. |
| Black, frozen or empty frames in capture | Studio window covered, minimised, or on another desktop during recording | Keep Studio visible and uncovered for the whole take; disable notifications; re-record. |
| Agent cannot see Studio / MCP tools missing | MCP server off, wrong client enabled in Quick connect, agent not restarted, outdated Studio | Update Studio; Assistant → … → Manage MCP Servers → enable; Quick connect the right client; restart agent; check the green connected indicator. |
| MCP connects but edits fail or hit the wrong place | Multiple Studio windows open; permissions denied | Close extra places; confirm which place the agent targets; review permission prompts deliberately. |
| Characters break apart / joints wrong when animated | Rig type vs place avatar-joint setting mismatch | Check rig (R6/R15) and the place's avatar joint upgrade setting; test one character before animating the cast. |
| "Not enough credits" in Forge | Free allowance used up or smaller than expected | Stop generating; reuse library assets, free Sketchfab/Creator Store items, or build from parts. Never buy credits/plans without the user's explicit say-so. |
| Voice and action drift apart | Animation timed by eye, or voice regenerated after animating | Re-derive the timing table from the final voice; re-key the Luau timeline to it. |
| Crop cuts off characters/signs | Set dressed for 16:9 | Reframe camera/set for the centre vertical column; preview the 9:16 crop before recording. |
| Skill not loading in the agent | Wrong folder, nested too deep, missing frontmatter | One level deep in the documented skills folder; `SKILL.md` starts with `---` frontmatter; restart/reload agent. |
| Everything is slow on first video | World + cast + toolkit being built | Expected. Reuse (§5) is what makes videos 2+ fast; say so honestly instead of promising speed. |

## 7. Copyright, reused content, and platform safety

- **Original stories only.** Same genre, your own rule, characters, script,
  world dressing and edit. Copying another channel's story, voice, thumbnail
  or world risks copyright strikes and reused-content rejection for
  monetisation.
- **Add your own touch:** your voice (or a voice you have rights to), your
  recurring cast, your caption style, your endings. Mass-produced identical
  templates with only the text swapped are exactly what reused-content
  policies target.
- **Assets:** log every external asset's source and licence; "free to
  download" is not automatically "free to use commercially". Check Forge,
  Sketchfab and Creator Store terms for the tier you actually have.
- **Music:** licensed/library/original only. No copyrighted songs, even
  sped-up or pitched.
- **Roblox rules:** follow Roblox Community Standards and Creator terms;
  keep content age-appropriate; no scams, no "free Robux" hooks, no personal
  information on screen.
- **Accounts and money:** the agent never creates accounts, enters passwords
  or verification codes, buys credits/plans/Robux, or posts videos. Those
  are the user's actions, on the user's decision.

## 8. Companion skills (verified installed for this workspace)

Checked under `~/workspace/custom-skills/` on 2026-12-31 — all present:
`roblox-studio-workflow` (place editing, Studio MCP, playtest ladder),
`roblox-luau` (Luau language), `roblox-characters` (rigs/avatars),
`roblox-ui` (in-Studio UI), `roblox-physics`, `roblox-networking`,
`roblox-datastores`, `roblox-simulator-economy` (only if a story world grows
into a game), `ffmpeg-skill` (crop/captions/loudness), `remotion-captions`
(caption styling/rendering), `hyperframes` (frame-based video work).
Load the relevant companion before deep work in its area; this skill owns the
story-video workflow, companions own their domains. On another machine,
install equivalents or work without them — do not claim a companion exists
where it was not checked.

## 9. Copy-paste master prompt

```text
Use the roblox-story-shorts skill. Help me make one original vertical Roblox
story Short, acted out inside Roblox Studio, and stop at each approval gate.

First, check my setup and report honestly what is ready and what is missing:
Roblox Studio open on my Baseplate story place, Studio MCP enabled and
connected to you (prove it by listing the open place), Forge connected only
if I say so (report the real credit balance; never spend credits or buy
anything without asking me first), OBS ready to record the Studio window at
60 FPS, ffmpeg and Python available. Do not create accounts, ask for
passwords/codes, or post anything.

Then propose 5 original "In this world..." story rules, each with the hook
line, the lead character, and the twist in one sentence. I will pick one.
Write the full narration script (120-160 words, hook in the first 3 seconds,
a beat change every 5-8 seconds, twist in the last 5 seconds) plus a beat
list of what is on screen for each line, and STOP for my approval before
building anything.

After I approve: make the voice first (my recording or a free local voice),
build a word/line timing table from the final voice, and schedule everything
against it. Reuse my saved cast and town set; re-dress props/lighting instead
of generating new assets, and ask before any credit spend. Animate characters
and camera with a Luau timeline keyed to the timing table, framed for a 9:16
centre crop. Show me a Play test of the first 5-15 seconds for approval
before finishing the whole take.

For the final: I will keep Studio visible and uncovered; record the Play
session with OBS at 60 FPS (never Studio's ~10 FPS built-in recorder), or
tell me exactly when to press Play/record. Then crop to 1080x1920, add synced
captions inside the safe area, soft licensed music under the voice, normalise
to about -14 LUFS, and run the QA checklist in the skill. Deliver the MP4, a
poster frame, the script + timing table, an asset/source log, and an upload
pack (title, description, 3-5 hashtags). I upload it myself.
```

## 10. Alternatives — other routes to the same kind of Short

Sushil's instruction (31 Dec 2026): learn from the alternatives shown
alongside this route and use an alternative when it fits better. The routes
below are described in original wording from public page facts, with credit
to Nafay 3D's skill library at https://nafay3d.com — his skill files, text
and bundled assets are **not** copied or rebranded here, and none were
downloaded for this write-up. If Sushil downloads one of his free skills
himself, read its licence/README first and follow its terms; do not
redistribute its characters, animations or text as ours. The same hard rules
apply on every route: original stories, no account creation or passwords by
the agent, no spend without approval, no posting by the agent.

### Route 1 — Main: real Roblox Story Shorts (this skill)
Roblox Studio MCP + Antigravity (already installed on Sushil's Mac) or
Claude Code (paid, Pro or higher), Forge optional, OBS 60 FPS capture.
This is the only route that is genuinely *in Roblox*, with its recognisable
look and audience. It needs Studio on his Mac (Windows/macOS only — no Linux
build) and his own Roblox account, so it cannot run end-to-end on a Linux
VM, and Muse cannot control desktop Antigravity/Studio through Chrome.
Use it when the Roblox look itself is the point and he is at his Mac.

### Route 2 — Open skill: roblox-in-this-town (Antigravity)
SandeshYaar/roblox-in-this-town
(https://github.com/SandeshYaar/roblox-in-this-town) is a public Antigravity
skill for the same format, cited here with attribution: Studio's built-in
MCP, frame-by-frame rendering instead of OBS capture, first-place approval
before rendering the rest, voice timing driving the action, and
`StarterPlayer > AvatarJointUpgrade = Disabled` set once by hand for
code-posed classic joints. Its README states MIT (adapted from
laSenu/roblox-in-this-town); check the repo's LICENSE file before copying
anything from it — this skill echoes only the general ideas above in its own
words. Same Mac/Studio/account needs as Route 1; the frame-by-frame render
avoids OBS but Studio must stay visible and uncovered while frames render.
Use it when OBS capture is the pain point, or as a reference implementation.

### Route 3 — Blender Story Shorts (no Roblox)
Per the public nafay3d.com listing: Blender 4.4 or newer, ffmpeg, Python
3.10–3.12; characters/props via ForgeGUI **or** your own rigged characters
(e.g. Mixamo), 43 included animations in his pack, free local voice
(ElevenLabs optional), captions/music/SFX, vertical or landscape, and "you
never open Blender" because the agent drives it. His version needs Claude
Code Pro or higher; Forge credits pay for generated characters/props.
Our original equivalent: agent-written Blender Python with our own low-poly
or properly licensed rigged characters and our own animation clips — do not
reuse his bundled animations/assets unless Sushil downloads them under his
terms. Blender runs on Linux, macOS and Windows, so this route can run fully
agent-side on a Linux VM (render speed depends on the machine/GPU — test a
short proof before promising times). No Roblox account needed. Use it for a
polished 3D story look without waiting for Studio/account setup.

### Route 4 — PS2 Story Shorts (no Roblox, retro look)
Per the public nafay3d.com listing: Blender 5, ffmpeg, Python 3.10–3.12;
deadpan dialogue Shorts staged like a PlayStation 2 cutscene, a voice per
character running locally (ElevenLabs optional), yellow pixel captions,
music and SFX; his 113 MB pack includes 10 low-poly characters, sets, 13
motion-capture animations and 3 example videos, ForgeGUI only for new
characters/props, and a 1-minute Short renders in about 10–15 minutes. His
version needs Claude Code Pro or higher. Our original equivalent: our own
low-poly characters/sets and simple procedural or licensed mocap-style
motion in Blender, same caption style idea, no bundled assets copied.
Blender 5 runs on Linux/macOS/Windows, so this can also run fully
agent-side; no Roblox account. Use it when a funny retro dialogue format
fits better than a narrated "In this world..." story, or for fast volume.

### Route 5 — Faceless Shorts (fallback narrated format)
Per the public nafay3d.com listing: Node.js 22+, ffmpeg, Chrome, Python
3.10+; topic in, script + local voice + animated visuals + word-timed
captions out, in several drawn/3D looks. No 3D world, no characters to rig,
no Roblox or Blender. This is the lightest route and runs on a Linux VM
with ordinary web tooling. Use it as the fallback when a story idea is
strong but 3D production is blocked, or to test hooks/scripts cheaply
before committing to a 3D route. It does not look like Roblox — do not
label it as a Roblox video.

### Comparison

| Route | Needs account? | Runs on Linux VM? | Mac needed? | Cost | Best for |
|---|---|---|---|---|---|
| 1. Real Roblox (this skill) | Yes — own Roblox account (free) | No — Studio is Windows/macOS only | Yes (or Windows PC) | Antigravity free tier or Claude Code paid; Forge optional credits | Authentic Roblox look/audience |
| 2. roblox-in-this-town (open) | Yes — own Roblox account (free) | No — same Studio limit | Yes (or Windows PC) | Free skill (README states MIT); Antigravity free tier | Real Roblox without OBS; frame-by-frame render |
| 3. Blender Story Shorts | No Roblox account; Forge account only if generating assets | Yes — Blender on Linux (speed untested) | No | Blender/ffmpeg free; Forge credits or own characters; his pack needs Claude Code Pro+ | Polished 3D stories, fully agent-run |
| 4. PS2 Story Shorts | No Roblox account; Forge only for new assets | Yes — Blender 5 on Linux (speed untested) | No | Blender/ffmpeg free; local voices; his pack needs Claude Code Pro+ | Retro dialogue comedy, volume |
| 5. Faceless Shorts | No | Yes — Node/ffmpeg/Chrome/Python | No | Free tooling; local voice | Fast hook testing, fallback narration |

### Recommendation order for Sushil

1. **Now, Muse-only proof:** script + voice timing + a short code/Blender
   proof render on the Linux VM (own low-poly characters), so he can judge
   story, voice and captions without installing anything or creating an
   account.
2. **Then Blender / PS2 route fully agent-run:** if the proof lands, produce
   finished Shorts this way — no Mac time, no Roblox account, no spend —
   while keeping stories original.
3. **Real Roblox route (Route 1 or 2) once ready on his Mac:** when Studio
   + his account + OBS are set up there and he wants the authentic Roblox
   look, switch the same approved scripts/cast idea into Studio. Antigravity
   is already installed on his Mac; he does not want extra installs, so do
   not ask him to install alternatives on the Mac for routes Muse can run.

Unverified here: exact render times on this VM, Forge free-credit amounts,
and the licence terms inside Nafay's downloadable packs (not downloaded —
public page facts only). Verify before relying on any of them.

## 11. Sources and credit

This skill is an original write-up of a public workflow. It does not copy any
creator's skill text, and no one's work is rebranded here. Sources consulted
(2026-12-31):

- Nafay 3D — "How I Make Viral Roblox Story Shorts for FREE (Antigravity)",
  https://youtu.be/LXP0n59Q958 and the free skill library at
  https://nafay3d.com (Roblox Story Shorts download; page describes Claude
  Code Pro-or-higher route, ffmpeg + Python 3.10–3.12 + OBS, ~1–2 hours per
  Short). The same public page lists the alternatives in §10 — PS2 Story
  Shorts (Blender 5, 10 low-poly characters, sets, 13 mocap animations,
  yellow pixel captions, local voices, ~10–15 min render), Blender Story
  Shorts (Blender 4.4+, 43 animations, ForgeGUI or own/Mixamo rigged
  characters, local voice) and Faceless Shorts (Node.js 22+, ffmpeg, Chrome,
  Python 3.10+) — all described there as needing Claude Code Pro or higher.
  Credit for popularising these routes; download/licence terms are theirs —
  check the site before reusing their files. Nothing was downloaded.
- Google Antigravity — https://antigravity.google/download ; skills folders
  per Antigravity documentation (`~/.gemini/config/skills/`,
  `<project>/.agents/skills/`).
- Roblox Studio + Studio MCP — https://create.roblox.com and Creator Docs,
  Studio MCP page (Assistant → … → Manage MCP Servers → Enable Studio as MCP
  server; Quick connect clients include Antigravity and Claude Code;
  connected clients can modify places you can open — connect only trusted
  agents).
- Forge / ForgeGUI — https://forgegui.com (MCP asset generation; free/paid
  credit terms change — verify on the live pricing page before relying on
  any number).
- SandeshYaar/roblox-in-this-town — https://github.com/SandeshYaar/roblox-in-this-town
  (open Antigravity alternative; README states MIT, adapted from
  laSenu/roblox-in-this-town). Cited with attribution only; check the licence
  file in the repo before copying anything from it. Practical tips echoed
  here in original wording: voice-first timing, approving a short opening
  render, keeping Studio visible during long captures.
- OBS Studio, ffmpeg, Python — respective project sites; all free/open source.

Unverified / may change: Forge free-credit amounts and commercial-use terms,
Antigravity free-tier limits, Claude plan pricing, and exact Studio menu
labels across versions. Verify on the live pages at setup time.

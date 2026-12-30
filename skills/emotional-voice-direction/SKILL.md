---
name: emotional-voice-direction
description: Real-feeling Nepali/Hindi/English voice free with Edge TTS clause-by-clause emotion direction, breath pauses, crossfades, ducked CC0 bed, -14 LUFS. No account/credits. Use for emotional voiceover in any language.
---

# Emotional Voice Direction

Full detailed prompt (same as Viral Video Studio Video Skills Library):

```
EMOTIONAL VOICE DIRECTION — REAL-FEELING NEPALI / HINDI / ENGLISH VOICE, FREE (VIRAL VIDEO STUDIO)
Viral Video Studio by Sushil Kumar Sah — replace every [PLACEHOLDER] and give this to your coding agent. Free route only, $0, no account, no credits, no key. ElevenLabs is credit-limited: never use it.

STEP 0 — INSTALL (free, direct)
`pip install edge-tts` (Microsoft Edge TTS, no account/key). Also install companions from the catalogue https://sushil-viral-video-studio.pages.dev/skills-data.json if missing: openverse-sound, real-sound, ffmpeg-skill. Check first; reuse installed skills, do not overwrite my edits.

GOAL
Give [VIDEO / TOPIC] a voice in [LANGUAGE: Nepali / Hindi / English] that sounds like a real person feeling the lines — not a flat one-pass TTS read. Emotion: [EMOTION: sad→hopeful / energetic / calm / suspense / reverent]. Voice: [male / female].

VOICES (verified free)
- Nepali: ne-NP-SagarNeural (male, approved best) / ne-NP-HemkalaNeural (female)
- Hindi: hi-IN-MadhurNeural (male) / hi-IN-SwaraNeural (female)
- English: en-US-ChristopherNeural (male) / en-US-AriaNeural (female)
Hear approved samples before you start: https://sushil-viral-video-studio.pages.dev/sound/ (Nepali F Sagar + E Hemkala, Hindi H Madhur + I Swara, English J Christopher + K Aria, plus in-video mixes G/L/M).

WORKFLOW — CLAUSE-BY-CLAUSE DIRECTION
1. Write the script in spoken language (Nepali/Hindi in Devanagari), short lines, one idea per line, hook in first 3 seconds. Split into clauses: one breath/idea each, 6-10 clauses for a short script. Mark the emotional peak line.
2. Direct each clause with an emotion arc. Approved sad→hopeful arc (rate / pitch / volume / pause after):
   1: -28% / -16Hz / -14% / 0.38s · 2: -24% / -14Hz / -12% / 0.58s · 3: -18% / -10Hz / -8% / 0.32s ·
   4: -14% / -6Hz / -4% / 0.36s · 5: -10% / -2Hz / +0% / 0.68s · 6 PEAK ("I will not give up!"): -2% / +12Hz / +14% / 0.48s ·
   7: -8% / +8Hz / +8% / 0.30s · 8: -6% / +6Hz / +6% / end.
   Adapt: energetic = start -5% and rise to +10% rate, brighter pitch; calm = -15% throughout, small pitch moves, longer pauses; suspense = hushed -20% volume, long pauses, peak whispered then firm; reverent = slow, warm, even.
3. Generate EACH clause separately: edge_tts.Communicate(text, voice, rate=..., pitch=..., volume=...) in Python, or `edge-tts --voice [VOICE] --rate=-28% --pitch=-16Hz --volume=-14% --text "[CLAUSE]" --write-media clause.mp3 --write-subtitles clause.vtt`. Save word boundaries for captions.
4. Trim silence GENTLY only: ffmpeg silenceremove threshold -52dB keeping 60ms head/tail pad + 15ms micro-fades, so no tone is clipped or missing. Verify every word present from boundaries; regenerate any clause with missing words.
5. Join clause + breath pause (silence) with 70ms acrossfades so seams are inaudible. Level-match the dry voice.
6. Mix like a real video: voice enters ~1.2s over a soft CC0/Openverse bed (licence-checked, credited), sidechain-duck bed under voice (about -18dB under), gentle warmth: high-pass 70Hz, low shelf +2dB, soft compression, tiny room echo. Master -14 LUFS integrated, true peak -1.5 dBTP, report measured numbers.
7. Sync burned captions from word timings; captions must match spoken words exactly.

HONEST LIMITS (state them, never fake)
Edge voices have NO true emotion control — direction bends rate/pitch/volume/pauses. If it still sounds flat, say that is Edge's ceiling. Indic Parler-TTS (AI4Bharat, Apache-2.0) has true Nepali emotion prompts but gated Hugging Face access (account + accept conditions). Kokoro covers English+Hindi, NOT Nepali. Piper ne_NP-google-medium is offline Nepali but flatter (check model-card licence). Skip facebook/mms-tts-npl commercially (CC BY-NC).
Voice cloning: only your own voice or written-consent/licensed voice. Never clone a real person without consent.

QUALITY CHECKLIST
[ ] No flat one-pass read; clause arc audible (quiet start, peak, warm close)
[ ] Every word present, no clipped/missing tone, no audible joins/clicks
[ ] Voice clear over ducked bed; captions synced; phone-readable
[ ] Measured -14 LUFS reported; bed licence + credit saved in assets/audio/credits/
[ ] Cost $0; no account, credits or key used

REMIX: change [LANGUAGE], [EMOTION] or male/female and rerun the same direction. Report voice ID, arc used, measured loudness, file sizes and any limit hit.
```

# Genre Matrix — voice + layout by video type

Pick the genre row first. Voice especially, and layout, must match it.

| Genre | Voice arc | Pace | Layout | Captions | Music / SFX |
|---|---|---|---|---|---|
| Gaming / streamer | Calm → rising tension → shouted peak → laugh/relief | Variable, fast at peak | Facecam tight top ~30%, gameplay action bottom ~70%, headline on seam | 2–4 words on seam, spoken word highlighted | Soft bed far under voice, no harsh SFX |
| Horror gaming | Hushed, breathy, whisper before scare, silence after | Slow, long pauses | Dark grade, smaller facecam, gameplay full | Small, sparse, seam | Near-silence, room tone, one soft sting max |
| Comedy | Deadpan setup → beat pause → punchline lift | Timing pauses are the joke | Face punch-in at punchline | Punchline word accent | Silence before punchline |
| Esports / hype | Fast, confident, rising lists | Fast, short pauses | Play crop centre, facecam top, stats card | Fast 2–3 words, numbers accent | Driving soft bed, ducked |
| Cozy / chill | Warm, slow, smiling | Slow steady | Soft colours, wide gameplay | Gentle phrase captions | Lo-fi/rain bed, very low |
| Tutorial / talking-head | Warm teacher, pause before each step | Steady, breath between steps | Visual change ~2s illustrating words, punch-ins, cards/B-roll | 1–5 word phrases, lower-third, one accent | Soft bed far under voice |
| Business / explainer | Calm authority, numbers slowed | Measured | Data cards, counting charts, PiP | Phrase captions, numbers accent | Minimal bed |
| Story / motivational | Low/slow pain → turn → rising hope → warm resolve | Wide arc, breath pauses | Real B-roll per sentence, parallax | Karaoke/phrase, key line large | Emotional piano, ducked, -14 LUFS |
| Tech walkthrough | Clear, precise, pause on UI action | Steady, slower on clicks | Real UI full frame, cursor highlight, zoom | Captions + exact command text | Very low bed or none |
| Documentary / history | Deep, slow, grave | Slow 0.85–0.95 | Real evidence, animated maps, parallax | Karaoke, dates/names accent | Soft orchestral/piano, real ambience |


## Voice bases

- **English:** Kokoro-82M local (Apache-2.0). Locked base blend
  `af_heart 0.65 + af_bella 0.35` (warm teacher/explainer/story).
  Rotate other blends by genre — see roster.
- **Hindi:** Kokoro `hm_omega 0.70 + hf_alpha 0.30` base, fine-tuning ongoing.
- **Nepali:** directed Sagar best so far, Hemkala warm alternative,
  fine-tuning ongoing (Kokoro has no Nepali).
- Never flat single-pass TTS, never Piper for quality work, no paid voice
  unless you approve the cost first.
- Fine-tuning = direction/settings iteration (blend, speed, pitch, volume,
  pauses, emphasis, script wording), not retraining model weights.

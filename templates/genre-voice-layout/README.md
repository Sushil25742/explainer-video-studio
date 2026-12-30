# Genre Voice + Layout Templates

**By Sushil Kumar Sah** · [Viral Video Studio](https://sushil-viral-video-studio.pages.dev/#skills) · [Stream Clips](https://sushil-viral-video-studio.pages.dev/#skills/stream-clips) · [AI Video Editor](https://sushil-viral-video-studio.pages.dev/#skills/ai-video-editor)

Recognise the genre first — then voice, layout, captions and music follow.
Don't use the same voice everywhere: rotate per video/genre/series, keep
consistency only inside a series or recurring character, and fine-tune the
voice settings every video so the next one is better.

| Stream Clips (gaming) | AI Video Editor (tutorial) |
|---|---|
| ![Stream Clips proof](images/stream-clips-proof.jpg) | ![AI Video Editor proof](images/ai-video-editor-proof.jpg) |
| Facecam top ~30% · gameplay bottom ~70% · seam captions | Visual change ~2s · cards illustrate words · phrase captions |

*Proof frames: licensed stock footage (Mixkit Free License), Freedoom
gameplay CC BY-SA 4.0, music CC BY 4.0 / CC0 — full credits in the skill
entries on the website. Stock + directed TTS, no lip-sync.*

## How to use (5 minutes)

1. **Recognise genre** — [genre-matrix.md](genre-matrix.md)
2. **Pick + rotate voice** — [voice-roster-and-rotation.md](voice-roster-and-rotation.md)
3. **Pick layout template** — [stream-clips-template.md](stream-clips-template.md) or [ai-video-editor-template.md](ai-video-editor-template.md)
4. **Break down a reference** (structure only, make it original) — [reference-breakdown-template.md](reference-breakdown-template.md)
5. **Log + fine-tune** — [voice-fine-tune-log-template.md](voice-fine-tune-log-template.md)

## Genre at a glance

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


## Rules for every genre

- Script written spoken first: contractions, breath punctuation, hook in first 2 seconds / first real line.
- Voice arc mapped per segment: speed / pitch / volume / pause / emphasis, synced to visual events.
- Captions re-timed to the final voice; names and numbers checked by hand.
- Music real licensed + credited, ducked far under voice; no harsh SFX; master **-14 LUFS**, true peak ≤ -1.
- Frame contact sheet viewed before delivery: nothing cut off, overlapping, or empty.
- Honest label where stock/TTS/no lip-sync is true.

## Copyable master prompt

```text
Make a [GENRE] video, [duration], [aspect]. Voice: [roster voice/blend],
arc [start emotion] -> [peak] -> [close], pace [x], pauses before
[reveal/punchline/step]. Rotate: not the same voice as my last unrelated
video; consistency only within this series/character. Script spoken-natural,
hook in first 2 seconds. Layout: [genre layout spec], captions
[style/position], safe zones clear (bottom 20% + right 15% on vertical).
Music: real licensed soft bed ducked far under voice, no harsh SFX,
master -14 LUFS. QA frames before delivery. Log voice/blend/settings,
what was good/bad, and what to fine-tune next time.
```

Works in Muse, Claude Code, Google Antigravity, OpenCode and Codex:
paste the prompt, attach your video/link, and let the agent interview you
for genre, topic, language, voice and format before building.

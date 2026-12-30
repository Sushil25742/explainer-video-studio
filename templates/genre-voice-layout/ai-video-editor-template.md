# AI Video Editor Template — talking-head / tutorial

![AI Video Editor proof](images/ai-video-editor-proof.jpg)

**Website:** https://sushil-viral-video-studio.pages.dev/#skills/ai-video-editor
**Tested proof v2 (approved):** 1920×1080, 43.5s, -13.98 LUFS, Kokoro
Heart+Bella warm teacher, cut 49.84s → 43.5s (retake + silence + dead
air removed), graphics illustrating words. Stock + directed TTS, no lip-sync.

## Layout spec (1920×1080 or 1280×720)

```text
+------------------------------------------+
| presenter PiP/card   | visual card/B-roll| visual change ~2s,
| punch-in on emphasis | illustrating words| layout tweens on
|                      | counter/list/graph| sentence boundaries
|   [caption pill 1-5 words, 1 accent]     | lower-third, clear of mouth
+------------------------------------------+
```

## Steps

1. Transcribe locally (Whisper, English/Hindi). Show the cut plan first:
   silences, retakes, false starts with timestamps. Never cut meaning.
2. Open on the first real line. Tighten dead air, leave breath after key lines.
3. Genre voice: tutorial = warm teacher steady pace; business = confident;
   story = emotional arc; tech = crisp; documentary = deep slow.
   Rotate voice per series; English Kokoro Heart+Bella base.
4. Visual change ~every 2s illustrating exact words: number = counter,
   process = steps building, list = stacking items, claim = key words large.
   Punch-ins 1.14–1.25× on emphasis, B-roll/UI cards, structure labels.
5. Captions every word, 1–5 word replacing phrases, lower-third, one
   accent word max, clear of the mouth.
6. Music far under voice, soft taps only, no harsh SFX, master -14 LUFS.
7. QA frames + muted watch-through. Original file untouched. Never auto-upload.

## Known fresh-install fixes

- Pin `av==16.1.0` — av 19.1.0 breaks faster-whisper transcription.
- ffmpeg 9.1 removed `-filter_complex_script` — patch `cut.py`/`render.py`
  to pass the filter graph inline (or use a shim in your work folder).

## Copyable prompt

```text
Edit my talking-head video: [path]. Genre [tutorial/business/story/tech/
documentary]. Show cut plan first (silences/retakes with timestamps).
Voice matched to genre, rotated (not my last unrelated video), English
Kokoro Heart+Bella base unless genre needs another roster voice.
Visual change ~2s illustrating my exact words, punch-ins, cards/B-roll,
phrase captions lower-third clear of mouth, music far under voice,
-14 LUFS. QA frames before final render. Do not upload anywhere.
```

# Stream Clips Template — gaming / streamer vertical clips

![Stream Clips proof](images/stream-clips-proof.jpg)

**Website:** https://sushil-viral-video-studio.pages.dev/#skills/stream-clips
**Tested proof v2 (approved):** 1080×1920, 32.3s, -14.02 LUFS, Kokoro
Fenrir+Puck energetic male streamer arc, real facecam + gameplay, seam
headline/captions, hook in first 2s. Stock + directed TTS, no lip-sync.
Fine-tune carried: level=false, cap shout +4.5dB, rotate blend next series.

## Layout spec (1080×1920)

```text
+------------------------------+ 0
| FACE CAM tight face+shoulders|  top ~30% (~576px)
| clear of right 15% rail      |
+--------[ HEADLINE pill ]-----+  seam ~30%
| captions 2-4 words, highlight|  seam + ~60px
| GAMEPLAY crop to action      |  bottom ~70%
| (no HUD/chat clutter)        |
|  [bottom 20% = platform UI]  |  keep key content out
+------------------------------+ 1920
```

## Steps

1. Only clip creators who allow clipping, or your own streams.
2. Download audio first; transcribe locally (Whisper); rank moments by
   loudness, chat reaction and speech; show candidate timestamps.
3. Genre voice arc: calm → rising tension → shouted peak → laugh/relief.
   Horror = hushed, comedy = pause timing, esports = fast hype, cozy = soft.
   Rotate voice per series; never `--cookies` without explicit approval
   (it reads the signed-in browser session).
4. Cut 20–45s, start 3–5s before the moment, end after the reaction.
   Exact facecam box, gameplay cropped to action, headline fully inside,
   seam captions 2–4 words with spoken word highlighted.
5. Soft real licensed bed far under voice, no harsh SFX, master -14 LUFS.
6. QA contact sheet: no cut-off/overlap/empty boxes, safe zones clear.
   Write POSTING.md (caption + hashtags). Deliver for review, never auto-post.

## Copyable prompt

```text
Clip this stream: [link], genre [gaming/horror/comedy/esports/cozy],
focus [funniest/most exciting/most useful]. Facecam tight top 30%,
gameplay action bottom 70%, headline on the seam, captions 2-4 words
just below seam with spoken word highlighted, clear of bottom 20% and
right 15%. Voice arc matched to genre, rotated voice (not my last
unrelated video), soft licensed bed far under voice, -14 LUFS.
Show candidate timestamps first. QA frames. Do not post.
```

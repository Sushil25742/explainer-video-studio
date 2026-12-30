# Roblox Story Shorts — templates (original)

## Timing table template

| # | Line (exact narration) | Start | End | On screen: who / where / action | Camera |
|---|---|---|---|---|---|
| 1 | In this world, … | 0.0 | 3.0 | Lead alone, town street | Slow push-in |
| 2 | … | 3.0 | 8.0 | … | Pan to speaker |

## Script checklist

- [ ] Rule understandable in one sentence, no lore needed
- [ ] Lead named, ordinary, easy to root for
- [ ] Beat change every 5–8 seconds; no repeated beat
- [ ] Choice with a cost before the twist
- [ ] Twist re-reads the opening rule; final line echoes the hook, changed
- [ ] 120–160 words total; read aloud once before approving

## ffmpeg finishing commands (adapt paths; verify before running)

Crop centre to 9:16 and scale to 1080x1920:

```bash
ffmpeg -i raw_capture.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:a copy cropped.mp4
```

Burn captions from an .ass/.srt styled for Shorts:

```bash
ffmpeg -i cropped.mp4 -vf "subtitles=captions.ass" -c:a copy captioned.mp4
```

Loudness-normalise to about -14 LUFS (measure first, then apply):

```bash
ffmpeg -i captioned.mp4 -af loudnorm=I=-14:TP=-1:LRA=11 -c:v copy final.mp4
```

## Asset / source log template

| Asset | Source | Licence / tier | Credit cost | Reused in |
|---|---|---|---|---|
| Shop sign prop | Built from parts in Studio | Own work | 0 | Story 1, 2 |

## Story bank (add approved-but-unused rules here)

- Rule: … / Lead: … / Twist: … / Status: idea | script approved | made

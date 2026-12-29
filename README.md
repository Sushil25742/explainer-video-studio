# Explainer Video Studio

**By Sushil Kumar Sah** · [@Sushil25742](https://github.com/Sushil25742)

133 deterministic Three.js, WebGL and Canvas templates for explainer videos,
YouTube Shorts and thumbnails — rendered locally in pure code, with **$0 AI
video generation cost**. One prompt picks a style; the engine renders a crisp
1080p MP4 with voice, captions and sound, in 16:9 (1920×1080) or 9:16
(1080×1920).

## What's inside

| Collection | Styles |
| --- | ---: |
| 01 · Product & Launches | 11 |
| 02 · Viral Shorts & Hooks | 11 |
| 03 · AI & Dev Workflows | 18 |
| 04 · Investigations & Crime | 14 |
| 05 · Business & Global Maps | 31 |
| 06 · 3D Worlds & Science | 33 |
| 07 · Mindset & Book Essays | 9 |
| 08 · Cinema & Visual Craft | 6 |
| **Total** | **133** |

Plus a standalone thumbnail workflow: five grounded headline options, three
contrasting layouts, editable SVG/JPG exports, and a gallery of 133 examples
paired with 22 composition ideas, for horizontal or vertical cover art.

## Quick start

```bash
git clone https://github.com/Sushil25742/explainer-video-studio.git
cd explainer-video-studio
npm install --ignore-scripts
node core/cli.mjs list
```

Render a vertical sample:

```bash
node core/render/render-video.mjs quote-highlighter-reel --aspect 9:16 --duration 5 --fps 20 --out sample.mp4
```

Run the thumbnail tests:

```bash
npm run test:thumbnails
```

## Layout

- `core/` — deterministic render engine, CLI, MCP server, audio pipeline, QA
- `styles/` — 133 style templates, each with `style.json`, `STYLE.md` and a demo
- `skills/explainer-video-studio/` — agent skill workflow and thumbnail tools
- `docs/` — gallery site, demos, cards and guides

## About this edition

This is Sushil Kumar Sah's branded edition of the studio: rebranded,
reorganised and maintained by Sushil for his own video production work
(motivational Shorts, explainers and product launches). Style names in this
edition are generic studio names.

## License

MIT — see [LICENSE](LICENSE).

## Binary assets

Binary files (images, video, models) are kept in this repo as an encoded
backup under `assets-encoded/`. After cloning, restore them to their
original paths with `node scripts/restore-assets.mjs` — see
[ASSETS.md](ASSETS.md).

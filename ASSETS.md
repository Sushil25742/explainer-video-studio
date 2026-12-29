# Binary assets (encoded backup)

The binary files of this project (images, video, 3D models, WASM — 459
files) are stored in this repository as base64 text under
`assets-encoded/`, mirroring their original paths with a `.b64` suffix.
Files whose encoded form is larger than 8 MiB are split into
`.b64.part001`, `.b64.part002`, ... chunks.

`assets-encoded/manifest.json` lists every original file with its size,
SHA-256 hash and encoded part paths.

## Restore

After cloning, run:

```bash
node scripts/restore-assets.mjs
```

This reassembles and decodes every asset back to its original path and
verifies each file's SHA-256 against the manifest. It needs only Node.js
(no dependencies). The encoded backup can be kept or deleted afterwards.

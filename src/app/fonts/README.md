# Naira-sign font subsets

Each file holds one glyph, the naira sign (₦, U+20A6), cut from the same Google Fonts files that `next/font` serves. They exist only for speed: without them, the one ₦ character makes the browser download the whole latin-ext file of each font (about 180 KiB in total). See IMPROVEMENTS.md.

| File | Source font | Copyright |
|---|---|---|
| `naira-unbounded.woff2` | Unbounded (wght 500–700) | Copyright 2022 The Unbounded Project Authors (https://github.com/googlefonts/unbounded) |
| `naira-inter.woff2` | Inter (wght 400–600) | Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) |
| `naira-plex-mono.woff2` | IBM Plex Mono Medium | Copyright 2017 IBM Corp. |

All three are licensed under the SIL Open Font License 1.1 (https://openfontlicense.org). As modified (subset) versions, they are renamed "Meridian Naira Display/Body/Mono" so they do not use any Reserved Font Name.

To rebuild (fonttools + brotli): take the latin-ext `.woff2` for each family from `.next/static/media` after a build, then run `pyftsubset <file> --unicodes=U+20A6 --flavor=woff2` (for Inter, first limit the weight axis with `fonttools varLib.instancer <file> wght=400:600`).

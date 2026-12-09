# Naira-sign font subsets

Each file holds one glyph, the naira sign (₦, U+20A6), cut from the same Google Fonts files that `next/font` serves. They exist only for speed: without them, the one ₦ character makes the browser download the whole latin-ext file of each font (about 180 KiB in total). See IMPROVEMENTS.md.

| File | Source font | Copyright |
|---|---|---|
| `naira-unbounded.woff2` | Unbounded (wght 500–700) | Copyright 2022 The Unbounded Project Authors (https://github.com/googlefonts/unbounded) |
| `naira-inter.woff2` | Inter (wght 400–600) | Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) |
| `naira-plex-mono.woff2` | IBM Plex Mono Medium | Copyright 2017 IBM Corp. |

All three are licensed under the SIL Open Font License 1.1. The full licence text and the copyright notices are in `OFL.txt` in this folder. As Modified Versions (subsets), they are renamed "Meridian Naira Display/Body/Mono" so they do not use any Reserved Font Name (IBM Plex reserves "Plex"). The rename is inside the font files too, not just in CSS: name IDs 1, 3, 4 and 6 hold the new names. Only the copyright notice (name ID 0) still names the original authors, which the licence requires.

To rebuild (fonttools + brotli): take the latin-ext `.woff2` for each family from `.next/static/media` after a build, then run `pyftsubset <file> --unicodes=U+20A6 --flavor=woff2`, and set name IDs 1, 3, 4 and 6 to the new name with fontTools (for Inter, first limit the weight axis with `fonttools varLib.instancer <file> wght=400:600`).

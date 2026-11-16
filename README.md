# CSS Border Radius Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-border-radius-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable recreation of the uploaded 20.83-second screen recording.

## What appears in the recording

The page title is **CSS Border Radius Animation**. The page has a dark navy/blue diagonal-striped showcase framed by an orange border. Each example is a dark rounded card with a heading, a live shape preview, and an `HTML + CSS` code area.

The recording shows these examples in sequence:

1. **Blob Morph** — blue/cyan gradient blob. The visible source shows `220px` dimensions, `linear-gradient(135deg, #60a5fa, #22d3ee, #818cf8)`, and `blobMorph 5s ease-in-out infinite`. Its two visible border-radius states are preserved.
2. **Organic Wave** — green gradient organic shape. The visible source shows `220px` dimensions, `linear-gradient(135deg, #34d399, #10b981, #06b6d4)`, and `organicWave 4.5s linear infinite alternate`.
3. **Squircle Pulse** — pink gradient rounded square. The visible source shows `220px` dimensions, `linear-gradient(135deg, #f472b6, #ec4899, #fb7185)`, and `squirclePulse 3.6s ease-in-out infinite`.
4. **Corner Shift** — orange/pink/red square with changing corners. The visible source shows `220px` dimensions, `linear-gradient(135deg, #f59e0b, #fb7185, #ef4444)`, and `cornerShift 4.8s ease-in-out infinite`.
5. **Breathing Card** — purple/pink wide card. The visible source shows `260px` by `170px`, `linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)`, and `breathingCard 4s ease-in-out infinite`. The visible 50% state includes `border-radius: 80px 20px 80px 20px` and `transform: scale(1.04)`.
6. **Liquid Drop** — its heading is just visible at the very bottom of the recording, but its preview and code are not shown. A working liquid-drop animation is included as a reconstruction, not as extracted source.

## Extraction accuracy

Readable source declarations and values are retained. Some keyframe portions are clipped or too small to read clearly; those portions are completed to make the effects work. The sixth effect is inferred from its visible title alone. This is a visual/functional recreation, not a claim of byte-for-byte recovery of unseen source code.

## Run

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Scroll inside the orange-bordered showcase to inspect all six examples.
4. Click a code block to copy its HTML/CSS snippet (clipboard access depends on browser permissions).

No npm install, server, or external dependencies are required.

## Files

- `index.html` — all six previews and source panels
- `style.css` — layout, gradients, and border-radius animations
- `script.js` — click-to-copy convenience for code panels
- `README.md` — this guide

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)

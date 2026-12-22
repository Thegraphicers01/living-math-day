Build "The Living Notebook" — a 6-chapter interactive web application for National Mathematics Day (22 December) using Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, and qrcode.react.

Visual Direction & Theme:
- Warm brown-and-cream parchment aesthetic ("The Lost Notebook"): parchment (#F5F0E6), paper (#FBF7EC), espresso ink (#2C1E16), sepia (#8B5A2B), and gold (#C89B3C) accents with subtle paper texture, torn-paper clip-path frames, archival portrait styling, and ruled notebook backgrounds.
- Typography pairings for headings, body prose, monospace math readouts, and Devanagari labels.
- Full-viewport slide deck shell with keyboard arrows / PageUp / PageDown (clicker-friendly), touch swipe navigation, progress bar, per-chapter Notes & sources drawer ("Key facts", "Handle with care", "Sources"), and a full-screen QR modal.

Portraits & Assets:
- Store portraits under public/portraits/ with resilient <Portrait> fallback to initials if an image fails to load or has a slug/extension mismatch.
- Include portraits for Srinivasa Ramanujan, Aryabhata, Brahmagupta, Madhava of Sangamagrama, Pingala, Bhaskara II, C. R. Rao, and Shakuntala Devi.

Chapters & Interactive Modules:
1. Cover: Ramanujan portrait frame, National Mathematics Day intro, "Open the Notebook" CTA, and a QR badge to follow on mobile.
2. Zero (Sunya): Tributes to Aryabhata and Brahmagupta, animated SVG circle, and an interactive 10^p place-value ripple (1, 10, 100, 1000, x10).
3. Pi (pi): Tributes to Madhava and Ramanujan, rolling-circle HTML5 canvas demonstrating circumference = pi * diameter, and series comparison toggles (Madhava-Leibniz, Madhava sqrt(12), Ramanujan 1914) with step-by-step accuracy readouts.
4. Taxicab 1729: Hardy-Ramanujan story, preset buttons (1729, 4104, 13832), custom integer input, and animated two-cube split bars.
5. Hall of Indian Mathematicians: Torn-paper cards for Pingala, Bhaskara II, C. R. Rao, and Shakuntala Devi, plus a button to open full-screen QR codes.
6. Nature in Mathematics:
   - Interactive 4-tab switcher: Sunflower (Vogel phyllotaxis & golden angle 137.5 deg with angle/seed sliders, snap/shift controls, and 21/34 spiral highlights), Seashell (logarithmic spiral r = a * e^(b*theta) with growth-factor slider and golden/nautilus presets), Fern & tree (recursive branching canvas with depth and angle sliders), and Honeycomb (SVG hexagonal packing + wall-efficiency comparison vs. triangles and squares).
   - Torn-paper card linking Pingala's Matra-Meru rhythm counts to natural patterns.
   - Closing dual QR section & modal: QR #1 for the live deployed app URL, QR #2 for the master prompt / blueprint URL.
   - Subtle bottom-right watermark on the final slide ("F.Y. B.Sc.(CS) · Abdul Rehman Qureshi").

Quality & Deployment Requirements:
- Zero horizontal overflow across mobile, laptop, and 16:9 conference hall projectors.
- Respect prefers-reduced-motion, keep focus trapped cleanly inside the QR modal, and deploy smoothly via GitHub + Vercel.
```[cite: 1, 2, 3, 4, 5, 6, 7, 8, 9]

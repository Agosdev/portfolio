# Portfolio review · 31 December 2026

The existing editorial layout, colors, typography and phase equations remain intact. The hero introduces senior frontend work and psychology. Technology lines describe each project. Signal now exposes the demo, repository and case study together. Expand the project notes for full-size screenshots and Signal’s test report.

## Content and contact

The [public profile](https://github.com/Agosdev) describes more than seven years in frontend development across web and mobile. Senior is the owner’s stated positioning. The experience duration applies to frontend work overall. Psychology is owner-supplied background. No degree, license or employer is inferred. Contact links to the existing public GitHub profile only.

## Development methodology

The project pages pair product decisions with the evidence available for each one. The [Signal case study](https://github.com/Agosdev/signal/blob/main/docs/case-study.md) uses simulated feedback to illustrate a research workflow. The counts describe a synthetic dataset. No empirical user study or commercial impact assessment was conducted.

The portfolio uses semantic HTML and CSS for navigation, project descriptions and expandable notes. JavaScript handles the canvas study. Its native range input supports keyboard and touch, and the drawing updates only in response to input after the initial render.

AI tools assisted with implementation, test preparation and documentation. The results below describe browser checks and code analysis performed on the portfolio. Signal documents its own development and validation separately.

## Local checks

- Static HTML, CSS and JavaScript. A clean staging directory contained index.html, study.js, style.css and assets only. A Python HTTP server served it at /portfolio/. There is no compilation step.
- External ESLint recommended rules and strict TypeScript checkJs with no emit passed on study.js. The site has no toolchain dependencies.
- Playwright in Chrome passed five temporary checks. Four viewport runs covered loading, anchors, reload, image decoding, keyboard controls, expanded notes, reduced motion, page width and axe. Both narrow profiles also exercised the slider through emulated touch. No axe violations were reported in the expanded state. A first check flagged revalidated resources. The rerun confirmed HTTP 304 responses and accepted cache reuse.
- A synthetic burst of 360 input events produced one redraw with the final value. Twelve idle animation frames produced zero redraws. This measures scheduling only, not GPU speed or sustained FPS.
- Text contrast against the paper background measured 16.15:1 for ink, 7.07:1 for muted text and 6.81:1 for blue. All nine external destinations returned HTTP 200.
- At 320 × 720 the slider requires a short scroll. It fits the initial 375 × 812 viewport. Physical devices, assistive technology, other browsers and live Pages hosting remain unverified.

## Captures

[1440 × 900](1440.png) · [1280 × 800](1280.png) · [375 × 812](375.png) · [320 × 720](320.png)

Full-page images extend beyond the stated viewport. [Desktop hero](hero-1440.png) · [Mobile hero](hero-375.png)

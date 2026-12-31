# Agostina Ravazenghi · Portfolio

Open index.html directly or serve this directory as a static site. No build or external runtime dependencies are required.

The three projects share a single index. Signal illustrates a simulated research workflow. Ritmia and Acordia explore interaction through sound. The phase study on the homepage is an original canvas drawing controlled by a native range input.

[Desktop capture](docs/1440.png) · [Mobile capture](docs/375.png)

Checked locally in Chrome at 1440, 1280, 375 and 320 CSS pixels with reduced motion. Browser checks covered image decoding, page width, range keyboard input, anchor navigation, disclosure controls and an axe scan with the notes expanded. Nine external destinations returned HTTP 200. Physical devices and screen readers remain untested.

[Final review and screenshots](docs/report.md)

## Local verification and delivery

The site runs without a build step. Node 22 and Python 3 are used for release checks. The build command copies only the public HTML, CSS, JavaScript and project images to `.build/portfolio/`.

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Playwright uses installed Chrome on macOS. Elsewhere install Chromium with `npx playwright install chromium` before the browser tests. Keep port 4457 free for the static server. Run `CHECK_LIVE=1 npm run test:e2e` after publication to test the public URL and external destinations.

The [Pages workflow](.github/workflows/pages.yml) verifies pull requests and main. Deployment uses the tested files after verification succeeds on main in Agosdev/portfolio. Select GitHub Actions as the Pages source.

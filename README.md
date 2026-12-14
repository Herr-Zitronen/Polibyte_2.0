<div align="center">

<img src="assets/brand/polibyte-wordmark.svg" alt="PoliByte" width="280">

**The website of PoliByte, the Software Engineering club at ESPOCH (Riobamba, Ecuador).**

[English](README.md) · [Español](README.es.md)

[![CI](https://github.com/Herr-Zitronen/Polibyte_2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/Herr-Zitronen/Polibyte_2.0/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)

**[Live demo →](https://polibyte-site.der-zitronen-saft.workers.dev)**

</div>

<!-- TODO(demo): replace with the short motion capture once recorded: docs/media/demo.webp -->
<p align="center">
  <img src="design/screens/Main-1440.webp" alt="PoliByte home page on desktop" width="72%">
  <img src="design/screens/Main-390.webp" alt="PoliByte home page on mobile" width="20%">
</p>

## Highlights

- **Performance is a gate, not a goal.** Lighthouse CI fails the build if the home page leaves its budget (performance ≥ 90, accessibility ≥ 95, CLS ≤ 0.05) and a test caps the JavaScript shipped per page at 20 KB.
- **Test-driven, at three widths.** Every user story starts as failing tests: Vitest for logic, Playwright for behaviour and screenshots at 1440, 1000 and 390 px, axe for accessibility.
- **Motion that respects the user.** Only `transform` and `opacity` are animated, and `prefers-reduced-motion` leaves everything visible and still.
- **Typed content, previewed per branch.** Events, projects and members are Markdown validated with Zod; a missing field fails the build. Every branch gets its own preview on Cloudflare.

## Quick start

Requires the Node version in [`.node-version`](.node-version).

```bash
npm ci
npm run dev        # http://localhost:4321
```

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `preview` | Develop, build to `dist/`, serve the build |
| `npm run test` | Unit tests (Vitest) |
| `npm run e2e` | End-to-end, visual and accessibility tests (Playwright + axe) |
| `npm run check` | Types, lint and unit tests |

## How it is built

| Layer | Choice |
|---|---|
| Framework | [Astro](https://astro.build) with strict TypeScript; islands only where there is interaction |
| Styling | Hand-written CSS and design tokens, no UI framework |
| Content | Astro content collections validated with [Zod](https://zod.dev) |
| Motion | [Lenis](https://lenis.darkroom.engineering) smooth scroll on desktop only; native View Transitions |
| Hosting | Cloudflare Workers serving static assets |
| Testing | Vitest, Playwright, `@axe-core/playwright`, Lighthouse CI |

A few decisions worth reading: two button styles only, one gold accent colour, a single film-grain layer per page, and two-column layouts that stack at an explicit breakpoint instead of breaking. The full rationale is in [`DESIGN.md`](DESIGN.md).

## Quality and delivery

```
push / pull request ─► GitHub Actions: types, lint, Vitest, build, Lighthouse, Playwright + axe
                   └─► Cloudflare Workers Builds: main → production, any other branch → preview
```

GitHub tests and Cloudflare publishes. Branch protection blocks merges into `staging` and `main` unless the checks pass, and `main` additionally refuses placeholder content. Details in [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Documentation

Most project documents are written in Spanish.

| Document | Purpose |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Visual specification: tokens, components, motion, accessibility, performance |
| [`CONTENT_MODEL.md`](CONTENT_MODEL.md) | Schemas and rules for events, projects and members |
| [`BACKLOG.md`](BACKLOG.md) | User stories with acceptance criteria |
| [`docs/CONTENIDO.md`](docs/CONTENIDO.md) | How to load real content without touching code |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | Deployment and branch protection |
| [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) | Test plan by story |

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Security reports go through the private channel described in [`SECURITY.md`](SECURITY.md).

## License and credits

Code is [MIT](LICENSE). The Chimborazo background images are derived from a CC BY-SA 4.0 photograph; see [`CREDITS.md`](CREDITS.md).

## Author and contact

Built by [Herr-Zitronen](https://github.com/Herr-Zitronen). Club contact: club.polibyte@espoch.edu.ec · [@polibyte_espoch](https://instagram.com/polibyte_espoch) on Instagram.

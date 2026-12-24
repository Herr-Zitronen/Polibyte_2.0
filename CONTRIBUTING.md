# Contributing

Thanks for helping with the PoliByte website. Project documents are mostly in Spanish; code and identifiers are in English, and the UI copy is in Spanish.

## Before you start

1. Read [`CLAUDE.md`](CLAUDE.md) for the non-negotiable rules and [`DESIGN.md`](DESIGN.md) before any UI work.
2. Pick one story from [`BACKLOG.md`](BACKLOG.md). One story per branch and per pull request.
3. Install and run locally:

   ```bash
   npm ci
   npm run dev
   ```

## Workflow: test-driven

1. Write the tests for the story's acceptance criteria first and confirm they fail (red).
2. Implement the minimum to make them pass (green).
3. Refactor with the tests green.
4. Open a pull request. Never mark a story done without green tests.

Pure logic lives in `src/lib/` with its test next to it (`*.test.ts`). Components live in `src/components/`, one file per component.

## Checks

```bash
npm run test    # unit tests
npm run check   # types, lint and unit tests
```

`npm run check` runs `astro check`, which is heavy. On a modest machine run only `npm run test` locally and let CI do the rest.

Playwright (end-to-end, screenshots at 1440, 1000 and 390 px), axe and Lighthouse run in GitHub Actions on every pull request. Visual baselines are generated on Linux in CI.

## Branches and pull requests

- Branch from `staging` using a conventional prefix: `feat/`, `fix/`, `docs/`, `perf/`, `chore/`.
- Open the pull request against `staging`; `main` is production and receives releases from `staging`.
- Both protected branches require the CI checks to pass.
- Fill in the [pull request template](.github/pull_request_template.md): story, what changes and why, tests (red then green), screenshots at the three widths, and risks.

## Commits

[Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `chore:`.

## Content changes

Events, projects and members are plain files in `src/content/`. See [`docs/CONTENIDO.md`](docs/CONTENIDO.md) (in Spanish) and [`CONTENT_MODEL.md`](CONTENT_MODEL.md). A missing required field fails the build and names the file to fix.

## Security

Do not open a public issue for a vulnerability. Follow [`SECURITY.md`](SECURITY.md).

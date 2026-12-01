# Maintainer setup checklist

Work through this once after creating the repository on GitHub.

## Repository settings

- [ ] Add the GitHub topics `awesome` and `awesome-list` (repository page, gear icon next to About).
- [ ] Confirm the default branch is `main`.
- [ ] Enable GitHub Pages: Settings > Pages > Build and deployment > Source: **GitHub Actions**.
- [ ] Confirm the Actions workflows are allowed to run, and that the `broken-link` label exists so the link check can file issues.

## Before submitting to the main index

- [ ] Wait until the repository is at least **30 days old** before submitting to [sindresorhus/awesome](https://github.com/sindresorhus/awesome). The clock starts when the repository is created.
- [ ] Confirm `npx awesome-lint` passes on `main`.
- [ ] Replace every `TODO(maintainer)` comment with personally checked entries. Do not submit a list with empty sections.
- [ ] Review every entry personally and reword anything that doesn't sound like you before publishing — the awesome index rejects lists that read as AI-written.
- [ ] Check the sindresorhus/awesome submission rules in that repository's contributing guide.
- [ ] Review **4 other open pull requests** in sindresorhus/awesome, as its rules require, before opening your own.

## Ongoing

- [ ] Check the monthly link-check issues and fix or remove dead entries.
- [ ] Review outside pull requests against `contributing.md`.

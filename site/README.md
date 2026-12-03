# site/

This folder holds the source of the project website. It is published to GitHub Pages at
<https://techsecwhisperer.github.io/ars-infinita-notion/>.

These notes are for anyone, person or coding agent, working on the website.

## Scope

- Work only inside `site/`. The one exception is the Pages workflow, `.github/workflows/pages.yml`, which
  builds and deploys this folder.
- Don't change anything else in the repository: `packages/`, `plugins/`, `tools/`, `tests/`, `docs/`,
  release files, or other workflows. If the website needs a change somewhere else, open an issue that
  describes it instead.
- `docs/` holds the player guides as Markdown. Link to them from the site; don't copy them. One source per
  page means they can't drift apart.

## Layout

```
site/
  README.md        this file
  index.html       home page (or the generator's entry point)
  assets/          images, fonts, stylesheets and scripts
```

If you use a static site generator, keep its config and source inside `site/`, and set the build output to
a folder that git ignores (for example `site/_site/` or `site/dist/`). Never commit the build output.
The Pages workflow builds the site.

## How changes get published

1. Make a branch from `main` and do the work there.
2. Open a pull request into `main`. Every change needs the maintainer's approval before it can merge.
   Pushes made after approval need approval again.
3. All checks must pass. The leak check scans every file, `site/` included.
4. After merge, the Pages workflow deploys the site. Nothing is published from a branch or by hand.
   There is no `gh-pages` branch.

## Watch your pull request until it merges

Automated checks and scanners run on every pull request, and a reviewer may leave findings. Opening the PR
isn't the end of the task. Keep watching it:

- Check the PR's checks and review comments after each push, for example with
  `gh pr checks <number> --watch` and `gh pr view <number> --comments`.
- Fix every failing check and every review finding with a new commit on the same branch. Don't open a new PR,
  and don't dismiss or resolve a finding without fixing it or replying with the reason.
- Code scanning and secret scanning results also appear on the PR. Treat them as blocking.
- If a check fails for a reason outside `site/`, say so in a PR comment. Don't change files outside your
  scope to make it pass.
- The PR is done when it is merged, not when it is opened.

## Rules for the site

- **Public content only.** No secrets, tokens, API keys, email addresses or personal details. No links to
  private repositories, and no notes about internal tooling.
- **Paths:** the site is served under `/ars-infinita-notion/`. Use relative links, or a configured base
  path, so pages and assets resolve.
- **Pin your dependencies.** If the site needs packages, use a lockfile with exact versions. Pin workflow
  actions to a full commit SHA.
- **No tracking.** No analytics, ad or third-party tracking scripts.
- **Accessible and fast.** Use semantic HTML, alt text on images, readable contrast, and no heavy client-side
  frameworks unless a page needs one.
- **Accurate.** Describe only what the released product does. Feature names and wording must match the
  player guides in `docs/`.

## Pages workflow (to add with the first site PR)

`.github/workflows/pages.yml` should:

- on pull requests that touch `site/**`: build only (no deploy), so the build is checked before merge;
- on push to `main` touching `site/**`, and on `workflow_dispatch`: build, then deploy with
  `actions/upload-pages-artifact` and `actions/deploy-pages` to the `github-pages` environment;
- grant only `contents: read` by default, plus `pages: write` and `id-token: write` on the deploy job.

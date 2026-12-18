# textkit

A small Node.js CLI (`slugify`, `truncate`, `words`) with the GitHub Actions pipeline already wired: continuous integration on every push and pull request, a reusable setup action, and a release workflow that publishes a GitHub Release from a version tag.

## What you run locally

Requires Node.js 22 or newer. This repo pins Node 24 in `.nvmrc`.

```bash
npm ci
npm run check
node src/cli.js slugify "Hello, World!"
node src/cli.js words "one two three"
node src/cli.js truncate "hello there" 8
```

`npm run check` is lint plus tests. That is the same command the release workflow runs before it publishes.

## Pipeline

| Workflow | When it runs | What it does |
| --- | --- | --- |
| [CI](.github/workflows/ci.yml) | Push to `main`, every pull request, or **Run workflow** in the Actions tab | Lints, tests on Node 22 and 24, then packs an npm tarball and uploads it as the `textkit-package` artifact |
| [Release](.github/workflows/release.yml) | Push of a tag like `v0.1.0` | Re-runs checks, requires the tag to match `package.json`, and creates a GitHub Release with generated notes and the tarball attached |
| [Dependabot](.github/dependabot.yml) | Weekly | Opens pull requests for npm and GitHub Actions updates. CI runs on those pull requests |

Lint and test run in parallel. Packaging waits for both. A new push to the same branch cancels the in-progress CI run.

Shared install steps live in [`.github/actions/setup-node-project`](.github/actions/setup-node-project/action.yml). Both workflows call that action instead of copying `setup-node` and `npm ci`.

CI only requests `contents: read`. The release workflow requests `contents: write` so `GITHUB_TOKEN` can create the release. No extra secrets are required.

## Put it on GitHub

1. Create an empty GitHub repository (no README, so this history stays the only one).
2. Commit these files and push `main`.
3. Open the **Actions** tab. The CI workflow should run on that push. You can also run it manually with **Run workflow**.
4. Open a pull request with a small change. CI runs again. Download `textkit-package` from the run summary to confirm the tarball was built.

## Cut a release

The tag must match `version` in `package.json`. The starter version is `0.1.0`.

```bash
git tag v0.1.0
git push origin v0.1.0
```

The Release workflow creates the `v0.1.0` GitHub Release and attaches `textkit-0.1.0.tgz`. For the next release, bump `version`, merge that commit, then push the matching tag (`v0.2.0`).

## Where to change things

- Library behavior: `src/textkit.js` and `test/textkit.test.js`
- CLI: `src/cli.js`
- Node versions under test: `matrix.node` in `.github/workflows/ci.yml`
- What gets installed on the runner: `.github/actions/setup-node-project/action.yml`

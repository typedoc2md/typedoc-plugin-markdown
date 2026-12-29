# AGENTS.md

Guidance for AI coding agents working on this repository. For human onboarding
(forking, PR etiquette), see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Repository layout

npm workspaces monorepo, ESM (`"type": "module"`). For the supported Node
range see [CI](#ci) below — it is stated once, there.

- `packages/typedoc-plugin-markdown` — the core plugin. Most work happens here.
- `packages/*` — utility plugins (`typedoc-plugin-frontmatter`, `typedoc-plugin-remark`)
  and framework themes (`typedoc-vitepress-theme`, `typedoc-docusaurus-theme`,
  `docusaurus-plugin-typedoc`, `typedoc-github-wiki-theme`, `typedoc-gitlab-wiki-theme`).
  All depend on the core plugin.
- `devtools/` — internal build tooling (`@devtools/*`, not published). In particular
  `devtools/packages/prebuild-options` generates code and docs from option declarations.
- `docs/` — the public docs site (https://typedoc-plugin-markdown.org), Nextra 4 / Next.js.
  It is **not** an npm workspace; it has its own `package.json` and lockfile.

In the core package, `@plugin/*` is a tsconfig path alias for
`packages/typedoc-plugin-markdown/src/*` (resolved at build time by `tsc-alias`).

## Generated files — do not edit directly

Editing any of these typechecks fine and then your change is silently erased.
There are two generators, with very different triggers.

**Overwritten by the `prebuild` step of every build:**

| Generated file (core package) | Source of truth |
| --- | --- |
| `src/types/options.ts` | `src/options/declarations.ts` (JSDoc + declaration shape) |
| `src/theme/context/resources.ts` | files in `src/theme/context/{templates,partials,helpers}/` |
| `docs/content/docs/options/*.mdx` (and per-package option docs) | each package's `src/options/declarations.ts` |

**Overwritten by `npm run docs` at the repo root:**

| Generated file | Source of truth |
| --- | --- |
| `README.md` (repo root) | the `Packages` table is built from each package's `description`; surrounding prose is inline in `devtools/scripts/generate-readmes.ts` |
| `packages/*/README.md` | `## Overview` and `## Features` of that package's `docs/content/**/index.mdx`, plus the install snippet in `PACKAGE_README_CONTENT` |
| the table of contents in `CONTRIBUTING.md` | its own headings, via `remark-toc` |

`npm run docs` is **not** wired into any build, test or CI job — nothing runs
it for you and nothing fails when its output is stale. Run it by hand after
changing a package `description` or the `## Overview` / `## Features` sections
of a docs index page, and commit the result alongside the change.

Note `packages/*/README.md` is the package's npm listing page. It is read by
users, but it still does not warrant a changeset — see the Changesets section
below.

**To add or change an option:** edit `src/options/declarations.ts` (the JSDoc
comment becomes the public documentation), then run `npm run build` in that
package — prebuild regenerates the types and docs. Same model applies in the
other packages that declare options.

**To add a theme partial/template/helper:** create the file in the appropriate
`src/theme/context/` subfolder; `resources.ts` is regenerated from the folder
contents on build.

## Build and test

Build order matters: the themes and utility plugins build/test against the core
plugin's `dist`, so build core first (workspace order already handles this):

```bash
npm run build-all        # build every workspace package
npm run test-all         # test every workspace package
```

Scoped to one package (preferred while iterating):

```bash
npm run build --workspace typedoc-plugin-markdown
npm run test --workspace typedoc-plugin-markdown
```

### How the core tests work (fixtures + snapshots)

The pipeline, in order:

1. `pretest` wipes `test/fixtures/out` and runs **TypeDoc itself** over ~29
   fixture configs (`test/fixtures/configs/*.cjs`), each rendering the sample
   projects in `test/fixtures/src` to markdown in `test/fixtures/out`. This is
   the slow step.
2. Mocha specs (`test/specs/*.spec.ts`, run via tsx) read those output files
   and compare them against `test/__snapshots__/*.snap`.

Two consequences that are easy to get wrong:

- **Fixtures run the plugin from `dist`, and `pretest` does not rebuild it.**
  After editing `src`, run `npm run build` before `npm run test`, or the
  fixtures — and therefore the tests — exercise your *pre-edit* code.
  (`npm run build-and-run` = build + fast dev fixture subset.)
- **A missing snapshot passes silently**: the harness writes the `.snap` on
  first sight and asserts against what it just wrote. New output files are
  therefore *not* covered until their snapshot is committed and reviewed, and
  deleting a `.snap` file "fixes" a failure without fixing anything. Treat new
  or deleted `.snap` files in a diff with the same suspicion as changed ones.

Fast iteration: after one `build` + `npm run fixtures`, run specs directly
with `npm run mocha` (add a spec path to run a single file) — no need to pay
for fixture regeneration when only spec/snapshot files changed. Rebuild
fixtures whenever `src` or `test/fixtures` changes.

### Snapshot failures

1. **Read the diff first.** A failing snapshot is usually the test doing its job.
2. Only if the new output is the *intended* result, run `npm run test:update`
   in that package to regenerate snapshots — note it deletes
   `test/__snapshots__` wholesale and rewrites everything (it does rebuild
   first), so review the resulting git diff carefully before committing.

Never run `test:update` just to make the suite green.

## CI

Each package has its own path-filtered workflow in `.github/workflows/`
(`ci.yml` covers the core plugin and runs `lint-all`/`build-all`/`test-all`).
Changes touching only a package's `README.md`, `CHANGELOG.md`, or
`package.json` do not trigger its CI.

`gate.yml` is the exception: it runs `lint-all`/`build-all`/`test-all` on
every pull request and push to `main` with no path filter, and its `Gate`
check is the one required by branch protection. The per-package workflows
are path-filtered, so requiring any of their checks would leave a docs-only
pull request waiting for a check that never reports.

The gate always reports, but on a pull request it only runs install, lint,
build and test when application code changed; otherwise it passes in seconds.
The list of what counts as application code is at the top of `gate.yml`:
`packages/**` (except package READMEs and changelogs), `devtools/**`, the root
manifests and lockfile, compiler/lint/format config, and the workflows
themselves. The docs site, changesets and prose skip — the docs site is not a
workspace, so those steps never covered it; Vercel's preview build checks it.
Pushes to `main` always run the full cycle. A new top-level folder or root
config file that affects the build must be added to that list, or pull
requests touching only it will skip CI.

CI runs on **Node 18 and 20** (engines: `>= 18`) — the one place in this file
that states the value, and one of the four sites listed below. The
per-package workflows build and test on the floor, Node 18; the gate runs the
full cycle on Node 20. Local dev is often on a newer Node, so do not use APIs
newer than the declared floor in package source.

That range is declared in four places, and nothing keeps them in sync — there
is no `.nvmrc`, no `volta` pin, and no root `engines`:

- `engines.node` in every `packages/*/package.json`
- the `node:` matrix in every `.github/workflows/ci*.yml` (the floor)
- `node-version` in `.github/workflows/gate.yml` (the upper bound)
- the paragraph above

Changing the supported range means changing all four together, in one commit.
`release.yml` is deliberately not part of that set: its `node-version` pin is
the Node the publish job runs on, not the range consumers must satisfy, and it
moves independently.

**The range is inherited from TypeDoc, not chosen here.** The core plugin
declares a `typedoc` peer range; the Node floor is whatever TypeDoc declares
for that range. Whenever the peer range is bumped, read the new TypeDoc
release's own value and move the four sites to match it:

```bash
npm view typedoc@<peer-range> engines
```

Never raise or lower the floor independently of TypeDoc: a floor below
TypeDoc's promises support this plugin cannot deliver, and one above it rejects
installs TypeDoc itself allows. TypeDoc also declares a `pnpm` engine — that is
its own build constraint, do not mirror it here.

## Branch names

Branch off `main`, named after the issue being addressed:

- `fix/<issue>-<slug>` — bug fixes
- `feature/<issue>-<slug>` — enhancements, new options, new theme resources

`<issue>` is the GitHub issue number; `<slug>` is two to four kebab-case
words. Examples: `fix/881-prettier-editorconfig`,
`feature/873-expose-lib-functions`.

Use the issue number whenever one exists — including for preparatory or
follow-up commits that only lead up to the main change, so the whole thread
of work stays greppable against the issue.

With no issue behind the work, drop the number but keep the type:

- `fix/<slug>` / `feature/<slug>` — a bug fix or enhancement that changes
  the published package for users, e.g. one found in review. It is still a
  fix, not a chore; its commits drop the trailing `(#<issue>)`.
- `chore/<slug>` — work that leaves the published package unchanged for
  users: repo tooling, docs prose, dependency bumps, release chores,
  internal refactors.

## Linking issues

Reference issues without a closing keyword — `Refs #873`, or a bare `(#873)`
at the end of a commit subject:

```
fix(core): resolve anchors for inherited members (#900)
```

**Never write `Closes #873`, `Fixes #873` or `Resolves #873`** in a commit
message or a PR description. Issues here are closed when the fix is published
to npm, not when the PR merges, and GitHub has no repository setting to turn
that behaviour off — the keyword is the only trigger, so avoiding it is the
only control.

GitHub acts on `close`/`closes`/`closed`, `fix`/`fixes`/`fixed` and
`resolve`/`resolves`/`resolved` when immediately followed by an issue
reference, in a PR description or in any commit merged to `main`. The commit
convention above is safe because the keyword is never adjacent to the number —
`fix(core): … (#900)` does not trigger it, but `fix #900` would.

## Commit messages

Commitlint runs on a husky `commit-msg` hook and **rejects non-conforming
messages**. Conventional Commits with a mandatory scope:

- Types: `chore | docs | feat | fix | test | refactor`
- Scopes: `all | core | frontmatter | remark | docusaurus | vitepress |
  githubwiki | gitlabwiki | docs | refactor | quality | release`

Use `core` for `typedoc-plugin-markdown`. Example:
`fix(core): resolve anchors for inherited members (#900)`.
`feat: add option` fails (empty scope).

### AI attribution

Work done with an AI coding agent is marked with a single trailer in the
commit message:

```
Assisted-by: Claude Code
```

No email address — the trailer names a tool, not a person.

**Never use `Co-Authored-By` for an AI tool.** That trailer asserts
co-authorship: git and GitHub treat it as a second author and surface it as a
contributor. Authorship carries accountability — answering a bug report,
standing behind the change, being bound by the licence — and a model does none
of those. The human who reviews the change and pushes it is its sole author.
`Assisted-by:` is the convention converging across open source for tool-assisted
work; `Generated-by:` is its counterpart where a substantial portion is machine
written.

**PR descriptions carry no AI attribution of any kind** — no "Generated with …"
footer, and no `Assisted-by:` trailer either. The trailer belongs in commit
messages only. This file is the project's disclosure that AI agents work here,
and it says so more usefully than a per-PR or per-commit marker.

## Changesets

User-facing changes to a published package need a changeset in `.changeset/`
(`npx changeset`, or write the file by hand). Nothing in the build enforces
this — remember it. Format:

```md
---
'typedoc-plugin-markdown': patch
---

- Description of the change (#issue).
```

Name the file after the branch, without its type prefix:
`fix/909-type-parameter-anchors` gets `.changeset/909-type-parameter-anchors.md`.
Do not keep the random name `npx changeset` generates — rename it. Changesets
reads any filename, so this is purely for people: `ls .changeset` then shows
what the next release contains, and the issue number keeps two pending
changesets from colliding.

Note `.changeset/config.json` ignores `@devtools/*` and potentially packages
still in development — a changeset for an ignored package is silently dropped,
so check its `ignore` list. Every other published package takes a changeset
when it changes for consumers. The config also fixes
`docusaurus-plugin-typedoc` + `typedoc-docusaurus-theme` together, so a
changeset for either versions both.

**A changeset forces a version bump and a release, so add one only when the
published package actually changes for consumers.** That means runtime
behaviour, bug fixes, new or changed options, and public type signatures —
plus `peerDependencies`/`engines` ranges, which affect installs even though
nothing changes at runtime.

Do **not** add one for changes that leave the installed package equivalent:
README and docs edits, `package.json` metadata (keywords, description,
repository), internal refactors, tests, CI, and repo tooling. Manifest fields
are read from `package.json` at publish time, so they ship with the next
release regardless — a changeset for them only cuts a version whose changelog
entry tells users nothing they can act on.

## Releasing

`npm run release` is the only supported publish path. Its `prerelease` hook runs
`build-all` across the workspaces in dependency order, so every `dist` is
freshly built before `changeset publish` starts.

**CI stages packages; a maintainer approves them.** The npm trusted publishers
allow `npm stage publish` only, so `stagedPublishing` in `.changeset/config.json`
must stay on — a direct `npm publish` from CI is rejected. Nothing is live until
each staged package is approved on npm with 2FA. Approve
`typedoc-docusaurus-theme` before `docusaurus-plugin-typedoc`, which depends on
it.

Git tags, GitHub releases and the changelog-dates pull request are all created
when packages are *staged*, not when they are approved. Approve before pushing
anything else to `main`, that pull request included: the Release workflow runs
on every push, and tries to stage any version that is not yet live again, which
npm rejects.

**`prepublishOnly` must not run `npm run build`.** Changesets publishes every
package *concurrently*, and each `prebuild` begins with `rm -rf dist`. Because
`docusaurus-plugin-typedoc` depends on `typedoc-docusaurus-theme` and imports
from it, a concurrent rebuild deletes the `dist` it is compiling against, and
`tsc` fails with `TS2307: Cannot find module` and exit code 2. That is what
broke the 1.4.3 release, leaving six of seven packages published. The
`prerelease` build has already done the work — re-doing it per package adds
nothing but the race.

**The changelog dates arrive as a pull request — merge it or they never land.**
Changesets writes version headings without dates; after staging, the Release
workflow adds them and syncs `docs/content`, commits to
`chore/release-changelog-dates` and opens a PR. It cannot push to `main`
directly — branch protection rejects that with `GH006`, which silently cost the
2026-09-07 release its dates. The branch is force-pushed from the current `main`
each time and both scripts only touch undated headings, so an unmerged PR
accumulates the next release's dates rather than conflicting.

## Docs site

- Prose lives in `docs/content` (MDX); edit freely.
- Option reference pages are generated from `declarations.ts` files (see above) —
  never edit those in place.
- The docs site installs separately: `cd docs && npm install`.

**The compatibility table is updated by the release.** The table in
`docs/content/docs/releases.mdx` maps plugin version ranges to the TypeDoc
version they support. After staging, the Release workflow runs
`devtools/scripts/compatibility-table.mjs`, which reads the core plugin's
version and `typedoc` peer range from its `package.json` and puts the result
in the same pull request as the changelog dates — so, like the dates, it only
lands once that PR is merged. It used to be a hand edit and was two minors
stale when this automation was added.

- A release on the current TypeDoc range extends the top row's upper bound to
  the version just published.
- A release that changes the `typedoc` peer range opens a new row above it,
  leaving the previous row closed at the last version on the old range.

The script is idempotent and skips prereleases. If the table ever needs a hand
edit, keep the peer range in `packages/typedoc-plugin-markdown/package.json`
as the source of truth for which row a version belongs in.

## Pre-PR checklist

- [ ] Built and tested the affected package(s); `npm run lint --workspaces --if-present` clean
- [ ] No edits to generated files (regenerate via `npm run build`, or `npm run docs` for READMEs)
- [ ] Ran `npm run docs` if a package `description` or a docs index `## Overview` / `## Features` changed
- [ ] Snapshot changes, if any, reviewed in the git diff and intentional
- [ ] Changeset added for user-facing changes
- [ ] Commit messages pass commitlint (type + scope from the enums above)
- [ ] Branch name follows `fix/<issue>-<slug>` / `feature/<issue>-<slug>` (or `fix/<slug>` / `feature/<slug>` / `chore/<slug>` without an issue)
- [ ] No closing keywords (`Closes`/`Fixes`/`Resolves`) in commits or the PR description
- [ ] AI-assisted commits use `Assisted-by: Claude Code`, never `Co-Authored-By`

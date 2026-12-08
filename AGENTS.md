# AGENTS.md

Edge Delivery Services. Read a block first. Omissions are in the repo or known.

## Avoid
- `careers/scripts/aem.js` is vendored. Never edit.
- Markup comes from the backend. `curl localhost:3000/x.plain.html` first.
- `buildAutoBlocks` rewrites content before your block runs.
- Authors omit and add cells. Decorate defensively.
- No build step; devDependencies only.
- Scope CSS to `.blockname`; `-wrapper`/`-container` are section classes.
- Check `careers/styles/brand.css` and `careers/styles/themes/<brand>/<brand>.css` for an existing design token before adding CSS lengths; add a semantic token there when a new design value is needed.
- `fragment/fragment.js` is the only cross-block import. Otherwise use `careers/scripts/`.

- Code lives under `careers/` (`careers/scripts`, `careers/styles`, `careers/blocks`, …) because the sites are served at `www.<brand>.com/careers` behind Akamai; `head.html` and `404.html` stay at the root. Shared content paths (nav, footer, fragments, sheets, story index) go through `careers/scripts/content-root.js` (`content-root` in the bulk metadata sheet; empty = site root).

## Outdated
- `fstab.yaml`, `helix-query.yaml`, `paths.json` are retired. Config lives at tools.aem.live.

## Remember
- `npx -y @adobe/aem-cli up --url https://main--bsca-careers--blueshieldca.aem.page`: local code, previewed content (repoless site, so `--url` is needed).
- Feature PRs go into `develop`; releases go `develop` → `stage` → `main` (RULES.md, "Branches and environments"). Merging into a branch ships its code to that branch's sites at once; content publishes separately.
- A feature PR without a `{branch}--bsca-careers-develop--blueshieldca.aem.page/{path}` link is rejected (see the PR template).
- Commit messages and branch names are checked by `tools/rules.mjs` (Conventional Commits, description ≤72 characters, lowercase start; preview host ≤63 characters). See RULES.md.
- Storybook and visual tests live on the `tools/storybook` and `tools/visual-testing` branches, not in `develop`.
- All committed files are served. Use `.hlxignore`.
- Skills: `/plugin marketplace add adobe/skills`, then `aem-edge-delivery-services` (24 skills, incl. `docs-search`).

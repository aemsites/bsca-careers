# Blue Shield of California careers sites
Edge Delivery Services code for the careers sites of Blue Shield of California, Stellarus and Ascendiun. One code base serves nine repoless sites in the `blueshieldca` organization (three brands, each with Dev, Stage and Prod); content is authored in Document Authoring.

## Environments

| Environment | Branch | Sites | Preview / live |
| --- | --- | --- | --- |
| Dev | `develop` | `bsca-careers-develop`, `stellarus-careers-develop`, `ascendiun-careers-develop` | `https://develop--<site>--blueshieldca.aem.page` / `.aem.live` |
| Stage (UAT) | `stage` | `bsca-careers-stage`, `stellarus-careers-stage`, `ascendiun-careers-stage` | `https://stage--<site>--blueshieldca.aem.page` / `.aem.live` |
| Prod | `main` | `bsca-careers`, `stellarus-careers`, `ascendiun-careers` | `https://main--<site>--blueshieldca.aem.page` / `.aem.live` |

See [RULES.md](RULES.md), "Branches and environments", for the release flow. Authoring: [docs/authoring/README.md](docs/authoring/README.md).

## Documentation

The project is based on the aem-boilerplate. Useful documentation on https://www.aem.live/docs/:
1. [Developer Tutorial](https://www.aem.live/developer/tutorial)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

Commit, branch and push rules (Git hooks and CI checks) are described in [RULES.md](RULES.md).

## Local development

1. Clone `aemsites/bsca-careers` (the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) is already installed on it)
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy against the site's content (opens your browser at `http://localhost:3000`):

   ```sh
   aem up --url https://main--bsca-careers--blueshieldca.aem.page
   ```

   `blueshieldca/bsca-careers` is a [repoless site](https://www.aem.live/docs/repoless) that runs on this
   repository's code, so plain `aem up` would use the settings of the `aemsites/bsca-careers` code site
   instead. Your local code is served either way; `--url` only picks the content and site settings.
1. Open the `bsca-careers` directory in your favorite IDE and start coding :)

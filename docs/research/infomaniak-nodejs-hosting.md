# Running this Astro app on Infomaniak Node.js hosting

Research date: 2026-12-21

Primary sources:

- Infomaniak: [Create a Node.js site to deploy an application](https://www.infomaniak.com/en/support/faq/2537/web-hosting-create-a-nodejs-site-to-deploy-an-application)
- Infomaniak: [Modify a Node.js site's configuration in Manager](https://www.infomaniak.com/en/support/faq/2535/web-hosting-nodejs-modify-a-sites-configuration-in-manager)
- Infomaniak: [Diagnose and resolve application runtime errors](https://www.infomaniak.com/en/support/faq/2536/web-hosting-nodejs-diagnose-and-resolve-application-runtime-errors)
- Infomaniak: [Update the Node.js version of a website](https://www.infomaniak.com/en/support/faq/2534/web-hosting-update-the-nodejs-version-of-a-website-to-benefit-from-the-latest-security-and-performance-improvements)
- Infomaniak: [View open inbound and outbound ports](https://www.infomaniak.com/en/support/faq/2516/web-hosting-nodejs-view-the-open-inbound-and-outbound-network-ports)
- Infomaniak: [Publish a Lovable application on a Node.js site](https://www.infomaniak.com/en/support/faq/1568/web-hosting-publish-a-lovable-application-on-a-nodejs-site)
- Infomaniak: [Install and update n8n on a Node.js site](https://www.infomaniak.com/en/support/faq/2612/web-hosting-nodejs-install-and-update-n8n-to-automate-workflows)
- Infomaniak: [Install, configure, and update Ghost on a Node.js site](https://www.infomaniak.com/en/support/faq/2519/web-hosting-install-configure-and-update-ghost-on-a-nodejs-site)
- Astro: [Node adapter documentation](https://docs.astro.build/en/guides/integrations-guide/node/)
- Astro: [Using environment variables](https://docs.astro.build/en/guides/environment-variables/)
- Astro Node adapter source: [`standalone.ts`](https://github.com/withastro/astro/blob/main/packages/integrations/node/src/standalone.ts), [`vite-plugin-config.ts`](https://github.com/withastro/astro/blob/main/packages/integrations/node/src/vite-plugin-config.ts)
- Node.js: [CLI `--env-file` and `--env-file-if-exists`](https://nodejs.org/api/cli.html#--env-fileconfig)

## Short answer

Infomaniak's Node.js hosting expects a long-running Node process that listens on the port assigned by the Manager, exposed through the `PORT` environment variable. Even though the current site is static, the clean supported way to run it on a **Node.js site** is:

1. Add `@astrojs/node` in `standalone` mode.
2. Make the standalone server bind to all interfaces (`server: { host: true }`).
3. Add a `start` script that runs `node --env-file-if-exists=.env ./dist/server/entry.mjs` so server-only `.env` secrets are loaded at runtime without being committed.
4. Configure the Manager with build command `npm install && npm run build`, launch command `npm start`, and the chosen listening port (for example `8080`).

This configuration was tested locally against a disposable copy of this repo: it builds `dist/client/` (static assets and prerendered pages) and `dist/server/entry.mjs`, and the server serves pages and 404s correctly using `PORT`.

## Why the adapter is needed

- By default this app has no adapter and builds only static files into `dist/`.
- Astro's Node adapter documentation says a static build does not need an adapter for static hosting, but Infomaniak's Node.js site is a managed Node process, not a plain static file host. It expects a start command and a listening process.
- Adding the Node adapter to the current static output still works: Astro keeps pages prerendered and also emits a standalone server that serves the static files and any future on-demand routes.
- If server rendering is added later, the adapter is already in place. Set `output: "server"` or use `export const prerender = false` on routes that need on-demand rendering.
- Do not use `astro preview` as the production server; it is a local preview command.

## Required changes to this repo

### 1. Add the Node adapter

```sh
pnpm add @astrojs/node
```

`@astrojs/node@11.2.1` is the current version and peers with `astro@^7.5.0` (this repo uses Astro `7.5.2`).

### 2. Update `astro.config.mjs`

```js
// @ts-check

import mdx from "@astrojs/mdx"
import node from "@astrojs/node"
import sitemap from "@astrojs/sitemap"
import { defineConfig } from "astro/config"

import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
    site: "https://astralhoot.de",
    integrations: [mdx(), sitemap()],
    adapter: node({ mode: "standalone" }),
    // Standalone defaults to localhost when no adapter host/process.env.HOST is set.
    // Binding all interfaces is required when the app runs behind Infomaniak's proxy.
    server: { host: true },
    fonts: [],
    vite: {
        plugins: [tailwindcss()],
    },
})
```

Notes from the adapter source and local tests:

- Standalone mode reads `port` from `process.env.PORT` and falls back to `8080`.
- It also honors `process.env.HOST`; otherwise it uses Astro's `server.host` from the config.
- With the Astro default (`server.host: false`), the server listened only on `localhost` / `[::1]` in testing.
- With `server: { host: true }`, it listened on `0.0.0.0` without needing a `HOST=...` prefix in the launch command.

### 3. Update `package.json`

Add a production start script:

```json
{
    "scripts": {
        "start": "node --env-file-if-exists=.env ./dist/server/entry.mjs"
    }
}
```

`--env-file-if-exists=.env` loads server-side secrets from a `.env` file if present and does not fail when the file is absent. `--env-file=.env` also works but errors when the file is missing. Both flags are supported by the required Node `>=22.23.4` (added in Node 20.6 / 22.9 respectively).

The existing `engines.node` is `>=22.23.4`; select a matching Node.js version (preferably a recent LTS version offered in the Manager).

## Infomaniak Manager configuration

1. In the Infomaniak Manager, open the hosting plan and add a website using advanced technologies → **Node.js**.
2. Assign the domain/subdomain.
3. Choose the **custom** method and import the source via Git (GitHub/GitLab or any Git-compatible URL), ZIP, SSH, or SFTP. Private Git repos are supported with HTTP Basic auth (`https://user:password@github.com/...`).
4. In the site's **Advanced settings** (Node.js tab), configure:
    - **Execution folder:** `./` (the folder containing `package.json`)
    - **Build command:** `npm install && npm run build`  
      If a `package-lock.json` is committed, `npm ci && npm run build` is preferable. Infomaniak describes a fast/boosted build environment for this step.
    - **Launch command:** `npm start` (or directly `node --env-file-if-exists=.env ./dist/server/entry.mjs`)
    - **Listening port:** e.g. `8080` — it must match the port the app listens on. The adapter automatically uses the `PORT` passed by the Manager and falls back to `8080`.
    - **Node.js version:** a version satisfying `>=22.23.4`, ideally current LTS.
5. Save and restart the site from the dashboard. Check the **execution console**/logs if it does not start.

## Important Infomaniak constraints

- **Package manager:** Infomaniak's guides state that **npm and Yarn** are supported; `pnpm` is not listed. This repo currently has only `pnpm-lock.yaml`. The documented Manager examples use `npm install && npm run build`; testing in a disposable copy confirmed `npm install && npm run build` succeeds with the adapter added. For reproducible installs, either commit a `package-lock.json` (or Yarn lockfile) and use `npm ci`/`yarn install --frozen-lockfile`, or confirm pnpm availability with Infomaniak support before relying on `pnpm` in the build command.
- **Port:** the app must listen on the dynamic port provided via `PORT`; the Manager's listening port and the app's port must match. The standalone adapter handles `PORT` itself.
- **Build on the server:** deploy source without `node_modules/` and `dist/`. Native dependencies such as `sharp` must be installed for Linux by the server-side build; uploading macOS `node_modules` will break.
- **Network ports:** incoming traffic is only open on HTTP `80`, HTTPS `443`, and SSH `22` (outbound includes MySQL, PostgreSQL, Redis, SMTP, etc.). The Node app listens on its internal Manager port behind Infomaniak's proxy.
- **Environment variables:** Infomaniak's Node.js guides do not document a dedicated Manager env-var UI, but they do show setting variables inline in the launch/build command (n8n guide). See [Environment variables and secrets](#environment-variables-and-secrets) below for keeping values out of a public GitHub repo.
- **Node version updates:** Infomaniak warns when the selected Node.js version approaches end of life; keep the Manager selection aligned with `package.json` engines.

## Expected build/run result

After `npm run build`, the adapter produces:

```text
dist/
├── client/          # static assets, prerendered HTML, sitemap, RSS, images
└── server/
    └── entry.mjs    # standalone Node server
```

Running `PORT=8080 node ./dist/server/entry.mjs` serves the prerendered pages and static assets directly.

## Updating the site when code or content changes

Infomaniak's documented update flow is manual: update the files on the server, run the build from the Manager, then restart the application.

1. **Update the source on the server**
    - **Git import:** if the site's execution folder is a Git checkout, the documented example is to put `git pull` in the build command (`git pull && npm install && npm run build`). Guide 2535 explicitly recommends chaining tasks such as `git pull` followed by the build in the Manager build command.
    - **SSH/SFTP:** upload or pull changes into the site directory (shown in the Ghost guide as `~/sites/<site-name>`, and in other guides as `/srv/customer`).
    - **ZIP:** ZIP is described for initial import; for ongoing updates use Git or SSH/SFTP rather than assuming re-importing a ZIP updates the existing site.
2. **Run the build in the Manager**
    - In the Node.js site dashboard, under **Application Build**, click **Start** to re-run the configured build command (n8n guide shows this exact step for updates).
    - The build environment is separate and boosted; build logs can be viewed in the Manager.
3. **Restart the application**
    - After the build completes, restart the application from the site dashboard so the new `dist/server/entry.mjs` and configuration are loaded. The Ghost update guide explicitly says to restart from the dashboard after updating, and the n8n update guide says to restart to apply changes.

No automatic push-to-deploy/webhook is documented in Infomaniak's Node.js hosting guides. Deployments are triggered manually from the Manager (or scripted over SSH yourself).

### What this means for Astro content updates

With the default static output, all pages, RSS, sitemap, and Markdown/MDX content are compiled at build time. Adding a new post under `src/content/blog/` (or editing existing content) only appears on the live site after:

1. the updated source reaches the server,
2. the Astro build runs again in the Manager, and
3. the app is restarted if needed.

If content should update without a rebuild, the site would need on-demand rendering (`output: "server"` and/or `prerender = false`) plus a runtime data source; otherwise the build-then-restart flow is the expected publishing process.

## Environment variables and secrets

The goal is to keep real values off GitHub while making them available to the Astro build and/or Node runtime. This repo's `.gitignore` already ignores `.env` and `.env.production`; optionally widen that to `.env*` with an exception for a committed `.env.example` containing placeholders only. Never commit `.env`, and never put secrets in variables prefixed with `PUBLIC_`.

### Option A (recommended): keep a `.env` file on the server only

1. Create `.env` directly on the Infomaniak server via SSH/SFTP in the app's execution folder (`/srv/customer` in Infomaniak examples, or `~/sites/<site-name>`):
    ```sh
    cd /srv/customer
    nano .env
    chmod 600 .env
    ```
    File format (one `KEY=value` per line; `#` comments and quotes supported):
    ```dotenv
    DATABASE_URL="postgres://user:password@host/db"
    SOME_API_KEY="secret-value"
    ```
2. Load it when Node starts using the start script in `package.json`:
    ```json
    {
        "scripts": {
            "start": "node --env-file-if-exists=.env ./dist/server/entry.mjs"
        }
    }
    ```
    Or put the flag directly in the Manager launch command: `node --env-file-if-exists=.env ./dist/server/entry.mjs`.
3. Because `.env` is untracked and lives only on the server, a `git pull` in the Manager build command neither uploads it nor overwrites it. Avoid `git clean -fd` on the server because that would delete the untracked `.env`.

Notes from Node docs and local testing:

- Node loads variables from the file into `process.env`; variables already present in the process environment (such as Infomaniak's `PORT`) take precedence over values in `.env`.
- `--env-file=.env` throws if the file is missing; `--env-file-if-exists=.env` does not.
- Verified locally with the standalone Astro server: a `.env` containing `PORT=4570` was picked up via `node --env-file=.env ./dist/server/entry.mjs`, and the site responded `200` on port 4570.

### Option B: set variables inline in the Manager command

Infomaniak's n8n guide shows environment variables prefixed directly to the launch/build command in Manager:

```text
SOME_API_KEY="secret-value" NODE_ENV="production" node --env-file-if-exists=.env ./dist/server/entry.mjs
```

These live in the Infomaniak Manager configuration, not in GitHub. This is convenient for a small number of variables, but less convenient to maintain/rotate than a server-side `.env`. Never paste real values into committed files, issues, screenshots, or support logs.

### Build-time vs runtime in Astro

- **`PUBLIC_*` variables** (`import.meta.env.PUBLIC_*` or `astro:env/client`) are embedded into the client bundle and HTML. They are public by definition — never use them for secrets.
- **Astro build reads `.env` automatically** from the project root via Vite for `import.meta.env` values. Since Infomaniak's Manager build runs on the server in the app folder, placing `.env` there makes build-time values available automatically (for example, data fetched at build time). `.env` files are not loaded inside `astro.config.mjs`; for config-time variables use `process.env` or Vite's `loadEnv()` helper (Astro docs).
- **Runtime server secrets** (`process.env` / `astro:env/server` in SSR routes) are not loaded from `.env` automatically by Astro or the Node adapter. Use the Node `--env-file-if-exists` flag or Manager inline env from Option B. Server-only variables (no `PUBLIC_` prefix, `context: "server"`) are not included in the client bundle.
- **If building in CI/GitHub Actions:** store secrets in GitHub's encrypted Actions secrets and inject them during the workflow or upload `.env` to the server over SSH; never write them into the repository. The simpler Infomaniak-native flow above avoids this because the build happens on Infomaniak's server.
- **If a secret was ever committed**, rotate it immediately; adding `.env` to `.gitignore` later does not remove it from Git history.

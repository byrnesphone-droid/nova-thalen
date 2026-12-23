# Browser release alerts

Optional Web Push alerts for new Nova Thalen book releases. No paid push service. The VAPID public key is in `sw.js` and `js/push.js`. The private key stays in Cloudflare encrypted environment variables and in GitHub Actions secrets. Never commit the private key.

Alerts are sent only when a new book or boxset in `data/catalogue.json` becomes live. Every subscriber gets every release alert. There is no series picker.

The GitHub Pages mirror and localhost hide the opt-in unless the address includes `?pushdebug=1`. On `https://novathalen.com` the button also stays hidden unless `/api/push-health` returns JSON with `ok: true` and `kv: true`, so a zip deploy without Functions or a missing KV binding never shows a broken control. That health result is cached in `sessionStorage` for the visit. Live alerts run only on `https://novathalen.com`.

## One-time Cloudflare setup

Dashboard drag-and-drop zip uploads ignore `functions/`. Deploy with Wrangler so the subscribe API is live:

```bash
npx wrangler pages deploy . --project-name novathalen --branch main
```

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Create a KV namespace named `PUSH_SUBS`.
3. Open the Pages project `novathalen` → **Settings** → **Functions** (or **Bindings**) → **KV namespace bindings**.
4. Bind variable name `PUSH_SUBS` to that namespace for **Production**. Add the same binding for Preview if you want preview deploys to store subscriptions.
5. Open **Settings** → **Variables and Secrets** for Production and add encrypted values:
   - `VAPID_PUBLIC_KEY` = `BNoHMeOyuGjb_Nl1BUiOfjEld6JDs3I_eblkn9sZJbI7Guzzz6TRJ3KepZ6x3JeB9In6_3QVMhoifFFJo2morNI`
   - `VAPID_PRIVATE_KEY` = the private key that matches that public key (secret, not stored in this repo)
   - `VAPID_SUBJECT` = `mailto:novathalenauthor@gmail.com`
6. Redeploy with the Wrangler command above so Functions and the `PUSH_SUBS` binding are both active.
7. Check `https://novathalen.com/api/push-health`. It should return `{"ok":true,"kv":true}`.

`wrangler.toml` names the Pages project and the output directory. It does **not** contain a KV namespace id. A placeholder id would fail deploys, and a Wrangler config with `pages_build_output_dir` becomes the source of truth for bindings. Keep the `PUSH_SUBS` binding in the dashboard. If you later paste the real namespace id into `wrangler.toml`, use the live id from the dashboard, never a placeholder.

Cloudflare Pages already skips `functions/` and `node_modules/` on upload. Pages does not honour `.assetsignore`. `functions/_middleware.js` returns 404 for `/scripts/`, `/wrangler.toml`, `/package.json` and similar paths on the live host. GitHub Pages still publishes the repository as files; those sender files contain no secrets.

## GitHub Actions secrets

Add these repository secrets under **Settings → Secrets and variables → Actions**. Never echo them in logs.

| Secret | Purpose |
| --- | --- |
| `CF_API_TOKEN` | Cloudflare API token with **Pages Edit** and **Workers KV Storage Edit** |
| `CF_ACCOUNT_ID` | Cloudflare account id |
| `PUSH_SUBS_NAMESPACE_ID` | KV namespace id for `PUSH_SUBS` |
| `VAPID_PUBLIC_KEY` | Same public key as `sw.js` |
| `VAPID_PRIVATE_KEY` | Matching private key |
| `VAPID_SUBJECT` | `mailto:novathalenauthor@gmail.com` |

`.github/workflows/deploy-and-alert.yml` runs on push to `main` and on `workflow_dispatch`. It builds the site, deploys with Wrangler, then runs `scripts/release-alerts.mjs`. If `CF_API_TOKEN` or `CF_ACCOUNT_ID` is missing, the workflow skips deploy and alerts with a notice instead of failing.

The first alert run seeds `sent:<slug>` for every book and boxset that is already live, and sends nothing. Later runs alert only when a catalogue item becomes live, including boxsets and any future series added to `data/catalogue.json`. A book never alerts twice. If several titles go live in one push, subscribers get one combined alert.

## Local check

```bash
npx wrangler pages dev . --kv PUSH_SUBS
```

Open `http://127.0.0.1:8788/?pushdebug=1`. Local Functions accept `Origin` from localhost as well as `https://novathalen.com` and `https://www.novathalen.com`.

## Manual fallback send

`scripts/push-send.mjs` is a manual fallback. Automatic release alerts use `scripts/release-alerts.mjs`.

```bash
cd scripts
npm install
cd ..
export CF_ACCOUNT_ID=...
export CF_API_TOKEN=...
export PUSH_SUBS_NAMESPACE_ID=...
export VAPID_PUBLIC_KEY=BNoHMeOyuGjb_Nl1BUiOfjEld6JDs3I_eblkn9sZJbI7Guzzz6TRJ3KepZ6x3JeB9In6_3QVMhoifFFJo2morNI
export VAPID_PRIVATE_KEY=...
export VAPID_SUBJECT=mailto:novathalenauthor@gmail.com
node scripts/push-send.mjs --title "New Nova Thalen release" --body "A new book is out now. High-heat alien romance for adult readers (18+)." --url "https://novathalen.com/"
```

`--dry-run` counts subscribers and does not send. The sender never prints full endpoints or keys. Subscriptions that return 404 or 410 are removed from KV.

Dry-run against the mock list in this repo:

```bash
node scripts/push-send.mjs --dry-run --kv-file scripts/fixtures/push-subs-mock.json
node scripts/test-release-alerts.mjs
```

Those commands need no Cloudflare credentials.

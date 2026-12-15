# Keshav.apps

A static, JSON-driven application catalog for **apps.keshav.fyi**. Each application remains in its own repository and hosting environment. This hub has no backend, database, authentication, build step, runtime dependencies, trackers, or external fonts.

## Run locally

From this directory:

```sh
python3 -m http.server 4322 --bind 127.0.0.1
```

Open http://127.0.0.1:4322. Use an HTTP server: opening `index.html` through `file://` will not reliably allow JSON fetching. Refresh after changes; stop the server with Ctrl+C.

## Files

| Path | Purpose |
|---|---|
| `apps.json` | Single source of catalog, branding, navigation, and content configuration |
| `apps.schema.json` | Optional JSON Schema documentation and validation |
| `index.html` | Semantic shell and pre-JavaScript search identity |
| `css/styles.css` | Mobile-first layout, tokens, light/dark styling |
| `js/catalog.js` | Normalization, filtering, statistics, URL and launch rules |
| `js/app.js` | Safe DOM rendering and native details dialogs |
| `js/theme.js` | System/light/dark preference with optional localStorage persistence |
| `assets/` | Local icons, branding, screenshots, favicon |
| `CNAME` | Prepared custom domain; does not itself change DNS |
| `.nojekyll` | Enables direct static publishing without Jekyll processing |
| `robots.txt`, `sitemap.xml`, `404.html` | Search and fallback support |
| `VALIDATION.md` | Verification results and limitations |

## Content provenance and launch readiness

The portfolio's current public `projects.html` source was reviewed on December 15, 2026. It identifies SARView, QStudy, and SwipeHire and describes their functionality and stacks. GitHub's public repository API confirmed the source repositories used here. GitHub and LinkedIn URLs come from the portfolio source; independent profile ownership verification was not performed.

SARView's custom domain https://sarview.apps.keshav.fyi returned HTTP 200 on December 15, 2026 and serves the map prototype. Its project details were cross-checked against the portfolio and the résumé linked in its footer. It is listed as a live **team prototype**, not a production agricultural advisory service. QStudy and SwipeHire have no verified public launch URLs in the reviewed material; they are marked `preview-unavailable`. Do not treat example custom subdomains as deployed. QStudy's source is private according to the portfolio and is omitted. No synthetic future app or fabricated release metrics are included.

The catalog contains configured metadata, not an uptime monitor. A live count requires both `status: "live"` and an allowed HTTPS launch URL. Recheck the actual app before switching status.

Sources:
- https://github.com/K3shavC0des/Keshav-Personal-Portfolio/blob/main/projects.html
- https://github.com/K3shavC0des/KMAHackathonProject
- https://github.com/K3shavC0des/SwipeHire
- https://sarview.apps.keshav.fyi/

## Configuration

`schemaVersion` must be `"1.0"`. `site` contains `name`, `author`, `url`, `title`, `description`, `hero` (`eyebrow`, `headline`, `description`), `footer`, `catalogTitle`, `closing` (`headline`, `description`), and `links` (`home`, `portfolio`, `github`, `linkedin`, `email`). Set unused links to `null`. Header and footer links render automatically from valid entries. Text metadata is updated from JSON after loading. The HTML shell keeps essential identity and purpose available without JavaScript; when rebranding, update its fallback title, metadata and identity too. Update `CNAME`, sitemap and robots when changing domains.

Application properties:

| Field | Behavior |
|---|---|
| `id`, `name` | Required nonempty strings; IDs must be unique |
| `visible` | Only literal `true` publishes the app; hidden apps contribute to nothing public |
| `status` | `live`, `beta`, `coming-soon`, `maintenance`, `archived`, `preview-unavailable` |
| `displayOrder` | Numeric default ordering, then alphabetical name |
| `featured` | Subtle featured indicator and border; ordering remains explicit |
| `category` | Generates category filter; missing value becomes Uncategorized |
| `tagline`, `shortDescription`, `description` | Card summary and longer dialog copy |
| `technologies`, `tags` | Arrays searchable alongside name, descriptions, category, tagline |
| `features` | Optional list in details |
| `icon` | HTTPS or local relative image path; null uses initials and accent color |
| `accentColor` | Six-digit hex; invalid value uses a safe default |
| `screenshots` | Array of local/HTTPS paths or `{ "src": "...", "alt": "..." }` objects |
| `urls.live` | Launches only for live/beta status and a valid absolute HTTPS URL |
| `urls.source`, `urls.portfolio` | Optional external detail links |
| `problemStatement`, `role`, `projectType`, `version` | Optional details; omitted when empty |
| `releaseDate`, `lastUpdated` | Optional ISO dates (`YYYY-MM-DD`) |

Missing/malformed optional arrays become empty arrays. Unsupported statuses become preview-unavailable. Invalid or duplicate required application records are skipped. Invalid top-level structure triggers a meaningful retry state. Keep schema validation in your editor or CI to catch authoring mistakes; the schema does not provide configuration defaults.

### Add an app using JSON only

Develop, deploy, and verify the application first. Append an entry to `apps`, then commit `apps.json` and optional image assets. No HTML, CSS or JavaScript change is needed. This illustrative entry deliberately stays hidden and cannot launch:

```json
{
  "id": "focus-timer",
  "name": "Focus Timer",
  "visible": false,
  "status": "coming-soon",
  "displayOrder": 10,
  "featured": false,
  "category": "Productivity",
  "tagline": "A little space to focus.",
  "shortDescription": "Replace this with the verified application description.",
  "icon": null,
  "accentColor": "#4169B5",
  "technologies": [],
  "tags": ["focus"],
  "features": [],
  "screenshots": [],
  "urls": {"live": null, "source": null, "portfolio": null}
}
```

When ready, provide the verified URL, set the appropriate status and `visible: true`. Search, categories, details, counts and featured styling update automatically. To edit an app, change its entry. To remove it publicly, use `visible: false`; to show a retired project without enabling launch, use `status: "archived"`. Hidden data remains readable in the public JSON: never put confidential content there.

### Assets

Place optimized icons in `assets/icons/` and screenshots in `assets/screenshots/`, creating the directories as needed. Use relative paths, meaningful screenshot alt text, and compressed WebP/AVIF where suitable. Screenshots load lazily; failed screenshots show a textual fallback. Broken icons revert to initials. Empty screenshot arrays create no heading.

## GitHub Pages deployment

The live repository is [K3shavC0des/app-hub](https://github.com/K3shavC0des/app-hub), deployed at https://apps.keshav.fyi. GitHub Actions publishes the static files directly using `.github/workflows/static-pages.yml`; no Jekyll build or Node installation is required. The custom domain is configured and its certificate is approved. Changes pushed to `main` deploy automatically. The following branch-publishing steps are an alternative for a new installation; do not switch this existing repository away from Actions.

1. Create the repository in Keshav's account. Copy the contents of this directory into its root, including `.nojekyll` and `CNAME`. Review the files and commit them.
2. In repository **Settings → Pages**, choose **Deploy from a branch**, then the default branch and **/(root)**. No Node installation/build command is needed. The branch deployment may use GitHub's internal Actions workflow; this project needs no custom Actions file.
3. Before public DNS changes, in the account's **Settings → Pages**, add and verify the appropriate domain using the TXT record GitHub supplies. Keep that verification record. Domain verification protects the verified domain and its **immediate** subdomains: verify `keshav.fyi` for `apps.keshav.fyi`, and additionally verify `apps.keshav.fyi` to protect immediate nested names such as `qstudy.apps.keshav.fyi`. Do not assume apex verification protects every depth.
4. With explicit authorization, set the repository custom domain to `apps.keshav.fyi`. The root `CNAME` already contains that name.
5. At the DNS provider, add **only** `CNAME apps → k3shavc0des.github.io`. Targets have no protocol, path, or repository name. Preserve apex, portfolio and all mail records. Do not use wildcard records or replace nameservers.
6. Wait for GitHub's DNS check and TLS certificate, then enable **Enforce HTTPS**. Verify the actual catalog and its JSON/assets over HTTPS. Certificates and DNS may need time to propagate.

For a custom **GitHub Actions** deployment instead, use `actions/configure-pages`, `actions/upload-pages-artifact` with this directory as the artifact root, and `actions/deploy-pages`, with `pages: write`, `id-token: write`, and a `github-pages` environment. Set the custom domain in repository Pages settings; an artifact's `CNAME` is not a substitute for that setting in the Actions flow. Publish only this static directory, never the surrounding workspace, QA tools or unrelated sites.

### Independent application domains

Configure each app in its own repository/host and use explicit records. For a GitHub Pages app under Keshav's account, an approved example is `CNAME qstudy.apps → k3shavc0des.github.io`, with `qstudy.apps.keshav.fyi` set as that application's Pages custom domain. This is an example, **not** evidence that QStudy can be hosted solely on Pages: its Flask backend needs independent hosting. Use the frontend host's prescribed DNS target when the frontend is hosted elsewhere. GitHub Pages cannot execute Flask, Node servers, or other backend services.

Repeat domain verification and HTTPS checks for the appropriate parent and individual host. Then update only the catalog entry's live URL and status. There is no automatic wildcard routing. If retiring a domain, remove its DNS record before releasing its hosting association to reduce takeover risk.

GitHub references, checked December 15, 2026:
- [Custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)

## Troubleshooting

- **Catalog cannot load:** use HTTP, check that `apps.json` exists next to `index.html`, inspect its JSON syntax and top-level shape, then retry. Match filename case on GitHub Pages.
- **Launch is unavailable:** verify status is live/beta and `urls.live` is an absolute HTTPS URL; verify the destination manually. Do not change status merely to enable a button.
- **Missing card:** check `visible: true`, a nonempty name/id and unique ID. Reset search/category/status filters.
- **Image missing:** check path case and image encoding. Initials/text fallbacks keep the catalog usable.
- **Theme does not persist:** private mode or storage policies may block localStorage. Theme still works for the current visit; system/light/dark cycles through the control.
- **Custom domain fails:** inspect Pages settings, CNAME target, conflicting web records, verification TXT, propagation and certificate status. Keep email DNS untouched.
- **JSON edited but catalog appears old:** reload and check GitHub's deployment completed. The catalog fetch requests cache revalidation.

## Security and accessibility

Catalog text is rendered with DOM `textContent`, never injected as HTML. External destinations require HTTPS; credential-bearing URLs and executable schemes are rejected. Local relative paths are accepted only for images. New-tab links use `noopener noreferrer`. JSON must contain no keys, credentials or private configuration. Individual apps own their authentication, authorization and backend security.

Native `<dialog>` supplies modal focus containment and Escape handling. Focus returns to the Details control; close control is keyboard reachable. Search and category/status controls have labels; counts use a polite live region. Status uses words, not color alone. Focus indicators, reduced motion, image fallbacks and empty/error/retry states are implemented. No third-party analytics or runtime packages are loaded.


## Shared ecosystem design

The approved responsive design uses a dark opening theme, white/blue headings, compact mobile navigation, and the shared footer message: “Open to software engineering internships and AI/ML research.” Theme changes apply to the current page; opening or reloading starts dark. No DNS or email records are modified by the source changes.

Header branding and the six navigation links are configured in `apps.json` (`site.header`, `site.navigation`, `site.footerCallout`). `css/navigation.css` and `js/navigation.js` provide the same Menu/theme controls as the main site. SARView is first; only verified live URLs launch.


## Latest approved interface update

Pages open dark. Appearance is now a subtle footer control with Dark/Light choices for the current page. The main site, portfolio and Apps use the same mobile side panel, with yellow rectangular framing around blue menu highlights, including touch/mouse presses and focus.

The intro leads directly to compact app cards, with two cards per mobile row. Optional search/filters are below the grid. Authored SVG icons are configured in apps.json. Populated role sections use the shared bold saffron “My Contribution” heading.

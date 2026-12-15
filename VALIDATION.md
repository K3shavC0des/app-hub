# Verification — December 15, 2026

## Layout checks

Chrome/Playwright rendered the catalog at 320, 375, 390, 768, 1024, 1280, 1366, 1440 and 1920 pixels wide. Three configured cards rendered at every width, and no horizontal page overflow was detected. Mobile 390px, desktop 1440px, and dark laptop screenshots were visually inspected. Narrow layouts use one column, medium layouts two, and desktop layouts three. The tests use a 900px viewport height for the width sweep; the dark laptop screenshot uses 1366×768.

## Catalog and configuration checks

Passed case-insensitive technology search, category and status filters, clear search, empty results, reset filters, dynamic result counts, JSON-only addition, hidden entries excluded from cards/categories/search/statistics, optional null arrays, invalid status fallback, duplicate ID handling, unsupported top-level configuration, coming-soon launch prevention, and URL scheme/credential rejection. An empty catalog has a meaningful state. Invalid JSON and HTTP 503 both display retry controls; restoring valid data recovers the catalog.

## Interaction and accessibility checks

Details open from the correct card, focus moves to Close, Tab remains within the modal, Escape closes it, and focus returns to the triggering Details button. Light/dark/system modes, stored preferences and system dark detection passed. The native dialog is supplemented with explicit boundary focus cycling, including dialogs with only one enabled control.

Axe-core WCAG 2 A/AA, WCAG 2.1 AA and WCAG 2.2 AA checks reported zero violations in the tested details dialog and light/dark catalog views at 390px and 1440px. Normal-operation JavaScript page-error and console-error checks found none. This automated coverage does not replace human screen-reader testing or guarantee full WCAG conformance.

## Lighthouse check

Latest local Chrome Lighthouse mobile run after reserving space for asynchronous catalog controls:

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Measured cumulative layout shift: 0. A prior run exposed layout movement during JSON loading; fixed by reserving header, stats and filter space. Scores describe this localhost run, not deployed GitHub Pages performance. Hosting cache/compression, network conditions, future images and larger catalogs may change results. Do not advertise guaranteed scores.

## Source and navigation checks

The public current portfolio source and footer-linked résumé were inspected, and its public projects page returned HTTP 200. The SARView custom launch URL https://sarview.apps.keshav.fyi returned HTTP 200 and contains the Farm Moisture Watch map shell. Its source repository exists publicly. This is a launchability check, not a full functional or backend-availability audit of SARView. QStudy and SwipeHire have no confirmed launch URL and cannot be launched from the catalog. Source and portfolio links use HTTPS; external new-tab links include `noopener noreferrer`.

## Deployment boundaries and remaining work

The static hub is ready to place at a separate repository's root. The source has now been pushed to K3shavC0des/app-hub. Pages setup remains pending owner action; no Pages deployment or domain/mail DNS changes were performed. Before launch, confirm app descriptions with Keshav, authorize repository publication and domain configuration, verify ownership of appropriate parent domains, enable HTTPS, and repeat the smoke checks on the real host. Test Safari/Firefox and a real screen reader before claiming broad browser or assistive-technology coverage. The catalog status is configured metadata, not real-time uptime.

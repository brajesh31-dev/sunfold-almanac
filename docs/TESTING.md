# Test, hosting and release runbook

Run npm test. Twelve tests use the built-in Node runner with no runtime dependencies. Model tests check precisely nine latitude presets, invalid configuration, the nominal tilt, the ideal equator across 365 cycle days, north/south complementary lengths across all nine bands and 365 cycle days, polar continuous daylight/darkness, noon and horizon altitude consistency, actual geometric interval intersections, notebook immutable operations, duplicates, capacity, filter and hour formatting. Static tests check unique IDs and fragment targets, local file references, CSP and targeted DOM/network invariants, explicit simulation provenance, canonical URL, sitemap, robots and noindex error page.

The browser harness uses the pinned Playwright QA library and an existing Chromium/Chrome executable, not a browser download. It serves only the runtime directory over ephemeral localhost. For each of 1280, 768, 390 and 320 CSS pixels it exercises both normal and reduced motion: actual opposite high-latitude transitions, keyboard movement of the wheel, notebook addition and duplicate rejection, window changes, filters including an empty result, remove, undo, clear, and last-half-hour clamping. It records document width and offending non-table elements if overflow occurs, and verifies no unexpected external runtime request or uncaught page error. Separate scenarios intentionally fail the classroom JSON, check Retry, restore normal loading, and verify the custom 404 route. No file downloads or user data are written by tests.

All twelve Node tests passed during preparation. Local Chromium was unavailable (system wrapper alone, no underlying executable), so browser execution remains a hosted verification step. No installer or network workaround was attempted. Do not turn missing browser capability into a silent pass.

## Hosting checklist

1. Confirm source scope, original artwork and explicit classroom-only language. Confirm no personal location, actual date, dataset or biological claim has been added.
2. Verify model tests and native browser checks pass. Independently inspect the mobile workshop and notebook. Check CodeQL results for JavaScript and Actions.
3. Use GitHub Actions as Pages source. The pinned workflow uploads exactly site/ after both test suites. The deployment job limits write permissions to Pages/OIDC and runs only for main.
4. After hosted deployment, navigate to the verified Pages URL, confirm the actual workshop works, and inspect the canonical/sitemap/robots/404. Report preview, tests and deployment separately.

## Inactive release draft

The separately retained release workflow draft is **withheld from this preview** and is intentionally inactive while project-specific licence/release approval remains pending. Before activation require project-specific rights/license approval and owner review of the exact source, version and full commit SHA. Review its pinned action versions and archive membership and ensure applicable rights notices are included. The draft gates on exact main SHA, version, a rights approval input and a LICENSE file, reruns both tests using existing hosted Chrome, creates a deterministic-scope runtime archive/checksum, then checks main again in the release job. It refuses pre-existing exact tag/release and only then creates a release at the verified SHA. It is not a license grant, release claim, dispatch or registry operation. No release has been created during local preparation.

# Sunfold Almanac

![Original Sunfold Almanac emblem](site/assets/emblem.svg)

**An independent, interactive classroom seasonal daylight workbook.** Unfold an idealized annual cycle, compare abstract latitude bands, and assemble a notebook of hypothetical observation windows. The application links educational geometric calculation, tactile original paper-cut illustration, editable scenario controls and transparent source notes.

Inspired by the official [NASA Space Apps 2025 BloomWatch challenge](https://www.spaceappschallenge.org/2025/challenges/bloomwatch-an-earth-observation-application-for-global-flowering-phenology/), which concerns studying global flowering phenology using Earth observations. Sunfold deliberately takes a narrower, preparatory educational approach: learn seasonal light differences and define model-based observation exercises. It does **not** detect blooms, observe vegetation, predict flowering, implement a satellite pipeline, provide a real outdoor schedule, claim hackathon participation or imply affiliation with NASA or NOAA.

## Contents

- [Workshop walkthrough](#workshop-walkthrough)
- [Local start](#local-start)
- [Scientific basis and limitations](#scientific-basis-and-limitations)
- [Architecture](#architecture)
- [Verification and deployment](#verification-and-deployment)
- [Repository documentation](#repository-documentation)

## Workshop walkthrough

1. **Turn the year wheel.** Move the native slider between cycle day 0 and 364. The decorative wheel's pointer rotates, and the solar declination readout changes with the model. Four convenient buttons choose the model's nearest quarter-cycle days. These are not actual astronomical dates: day 0 is an idealized northward equinox.
2. **Compare two abstract latitude bands.** Choose from nine fixed synthetic options ranging from 75° S to 75° N. No city or actual location is needed. Each strip displays geometric light and dark intervals on an idealized 24-hour solar day, together with its exact modeled daylight duration. At high latitudes the model naturally shows continuous daylight or continuous darkness.
3. **Move the local solar-hour cursor.** The vertical cursor marks the chosen solar hour in the two strips and model solar elevations update. Official standard time, time zones and actual sunrise are intentionally not calculated. A model solar hour is a dimensionless instructional coordinate expressed on the daily 0–24 hour range. Noon is the meridian crossing.
4. **Compare four model phases.** The accompanying table provides daylight length and solar-noon altitude at four nearby quarter-cycle days. Read the numeric values rather than inferring exact dates from the illustrated wheel.
5. **Design a hypothetical lesson window.** Choose a fixed type of classroom exercise (shadow sketch, seasonal leaf diagram or model sky-height comparison), an abstract latitude band, start solar hour and positive duration. The duration limits itself to the end of the same model day. The program determines exactly how much of the window overlaps geometric daylight.
6. **Build a local notebook.** Add up to six distinct scenarios. Duplicate settings are rejected. Filter for fully lit, partly lit, or dark windows; remove an individual scenario or clear the notebook. One-step undo restores the previous notebook after a successful change. No account, name, actual location, date, file upload, or other personal detail is collected. Reloading loses the temporary notebook by design.
7. **Read the evidence.** Source notes explain the distinction between a mathematical daylight model and actual plant observations. Do not use the results for actual outdoor, safety, agricultural, legal or logistical decisions.

## Local start

```sh
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. A local HTTP server permits the native ES module and bundled classroom configuration to load. No build step, package runtime dependency, external font or API key is required. A direct file URI may be blocked by browser module loading rules. When configuration is missing or invalid, a clear retry state is displayed and the interactive model remains hidden. The static source notes continue to explain the app's purpose.

The deployed runtime is exactly site/. The canonical public project URL is https://brajesh31-dev.github.io/sunfold-almanac/; the source preview is publicly live.

## Scientific basis and limitations

[NASA Earth facts](https://science.nasa.gov/earth/facts/) states an approximate axial tilt of 23.4°. [NOAA GML's general solar position equations](https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF) give the solar zenith relation used for calculating the geometric horizon. Sunfold combines these documented facts with an original reduced educational model: an ideal circular orbit, 365 evenly advancing days, fixed axial tilt, and a geometric horizon at 90° zenith. NOAA's actual solar calculator uses further corrections, including refraction and finite solar-disc size, and is not this application.

Every calculated value is synthetic. The bundled JSON is a fixed set of classroom latitude presets, not an observation dataset. The application does not retrieve satellite data, infer plant events, use actual astronomical dates or estimate real times. A nominal day 91 is approximately the positive declination peak of the synthetic cycle; no calendar year or civil time zone is involved. The model does not include atmospheric effects, refraction, terrain, weather, twilight, eccentric orbit, actual leap years, longitudinal variation or changing terrestrial vegetation. A daylight interval is not an insolation or temperature estimate. See [model equations](docs/MODEL.md) and [source provenance](docs/DATA.md).

## Architecture

```
  nine abstract latitude presets
                  |
       same-origin validation
                  |
      cycle day / band A / band B / solar hour
                  |
          geometric daylight model
          |             |             |
        wheel       light strips    phase table
                  |
      band / start hour / duration / classroom activity
                  |
         exact interval overlap
                  |
      session-only notebook (up to six)
       filter / add / remove / clear / undo
```

The model uses pure functions for annual declination, zenith relation, geometric daylight, solar elevation, interval overlap and immutable notebook operations. The controller uses native controls, fixed validated inputs and safe DOM text nodes. The original schematic card and wheel are drawn as simple SVG artwork. The result is a static, local-only application with no third-party runtime. Read [architecture](docs/ARCHITECTURE.md).

## Verification and deployment

```sh
npm test
npm install --no-save --ignore-scripts --package-lock=false playwright@1.62.1
CHROMIUM_PATH=/path/to/existing/chrome npm run test:browser
```

Twelve local Node tests passed during preparation. They include mathematical anchor checks, equatorial consistency for 365 days, complementary north/south day lengths across all nine bands, polar cases, geometric horizon and solar noon, exact lesson overlap, notebook capacity, duplicate rejection, filtering, input errors, local links, CSP, canonical sitemap and 404. Native browser checks are prepared at 1280, 768, 390 and 320 CSS pixels, with normal and reduced motion; they cover real keyboard movement, polar comparison, duplicate and filter handling, undo/clear, window end constraints, fetch error/retry and HTTP 404. The local environment lacks a functioning Chromium executable, so browser execution was not performed locally; no installer was attempted. The [hosted Pages workflow](https://github.com/brajesh31-dev/sunfold-almanac/actions/runs/52216499636) passed all eight viewport/motion combinations and the error/retry and 404 cases at exact source commit `14cc71f4d025d4c7aed33dd9cced97f2a5589d19`. [CodeQL](https://github.com/brajesh31-dev/sunfold-almanac/actions/runs/52216499688) passed JavaScript/TypeScript and Actions. Direct public checks returned the exact deployed home, sitemap, robots, classroom JSON and custom 404 bytes; an unknown route returned HTTP 404. An independent live browser check added then undid a synthetic notebook scenario.

The pinned GitHub Actions Pages pipeline installs only the pinned QA test library, uses the runner's existing Chrome/Chromium (fails if absent), runs both suites and deploys only the tested static site artifact on main. CodeQL workflow definitions pin the actions to full commits. A separately retained release workflow draft is **withheld and inactive** pending project-specific owner approval: a new explicit release approval, license review and exact SHA/version check are required before activating or dispatching it. Nothing in this project publishes a registry package. See [test and release runbook](docs/TESTING.md).

## Repository documentation

- [Scientific source and provenance](docs/DATA.md)
- [Model equations and boundary conditions](docs/MODEL.md)
- [Architecture and state ownership](docs/ARCHITECTURE.md)
- [Accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md)
- [Contribution](CONTRIBUTING.md), [support](SUPPORT.md), [security](SECURITY.md), [privacy](PRIVACY.md), and [notice](NOTICE.md)

All interface graphics and text are original. No official marks, copied challenge participant work, protected images, music or other media are included. Numeric source facts and equations are attributed; the rest is a clearly labeled synthetic model.

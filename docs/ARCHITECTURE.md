# Local runtime and state ownership

The browser app has no build step, user authentication, external libraries, tracking or data transport beyond a single same-origin bundled configuration request. index.html defines landmark structure and controls; original vector artwork lives inline and in a small emblem; style.css implements the folded-paper layout; model.js holds pure validated geometry and notebook transformations; app.js manages current state and DOM updates. The static runtime files are independently servable under a GitHub project Pages prefix.

At startup, the application requests data/bands.json. It verifies model ID, documented source, fixed tilt, cycle duration, nine expected IDs, labels and exact numeric latitudes. Failed or invalid responses remain in an error/retry state. Successful loading populates native dropdowns with fixed abstract bands, selects defaults and renders an initial model result. No default fallback data silently fills an invalid response.

The year wheel, selected bands and solar-hour controls form a current workspace. The pure model calculates annual declination, geometric light duration, ideal interval endpoints and elevation. The renderer creates SVG bars with numeric coordinates in an explicitly bounded viewBox; labels are written as text, not HTML. A model day and two bands determine both the comparison strip and four-phase table. Since the same model is applied throughout, the numbers remain consistent across views.

The separate lesson editor uses the selected cycle day, an abstract band, fixed activity, start and duration. A change at the end of the model day clamps the duration without creating an overnight interval. Adding a scenario copies the model result into a page-local immutable list; duplicate settings and excessive capacity are rejected. Filter only affects displayed cards. Undo restores precisely the previous list after a successful mutation and consumes that undo slot. Clearing or reloading a page is not persisted. The notebook is not transmitted, downloaded or expanded into a real planning tool.

## Failure boundaries

A malformed configuration or failed fetch blocks the interactive workspace while static explanations remain readable. Empty notebook and filtered empty states are explicit. No untrusted user content is inserted into markup or interpreted as JavaScript. No personal location, date, identity or real schedule is gathered. Numeric model functions guard their ranges and clamping. The separately retained release workflow draft is withheld from the public preview pending specific owner approval.

## Extending responsibly

A future satellite dataset requires separate verified ingestion, licensing, product/version documentation, actual time and unit semantics, quality flags and validation. Keep modeled and observed values separate. Do not turn the synthetic deadline exercise into an actual date/location recommendation or claim a flowering forecast. The present local educational scope is complete without remote data access. Keep Pages gated on the current tests and ensure any future feature is judged through the actual browser entry point.

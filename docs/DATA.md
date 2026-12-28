# Scientific provenance and classroom scope

## Official challenge and primary references

The project is inspired by [NASA Space Apps 2025 BloomWatch: An Earth Observation Application for Global Flowering Phenology](https://www.spaceappschallenge.org/2025/challenges/bloomwatch-an-earth-observation-application-for-global-flowering-phenology/). The official challenge concerns global vegetation/flowering observations. This independent classroom almanac focuses only on light geometry and comparing hypothetical observation windows as an exercise before reading real observation data. No dataset of vegetation observations was downloaded; no claim of challenge completion, competition participation, award or affiliation is made.

The primary numerical reference is [NASA Earth facts](https://science.nasa.gov/earth/facts/), read 2026-12-28, which documents the approximate 23.4° tilt of Earth's rotational axis. NASA also documents Earth's orbital period as approximately 365.25 days; this project consciously simplifies the period to 365 evenly spaced integer model days. [NASA Space Place's seasons reference](https://spaceplace.nasa.gov/seasons/en/) explains why the two hemispheres' seasons differ with axial tilt. These sources support the educational concept; no numerical satellite or photographic material is incorporated.

The [NOAA Global Monitoring Laboratory general solar-position equations](https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF), read 2026-12-28, show the relationship between solar zenith angle, geographic latitude, solar declination and hour angle. Sunfold implements a reduced geometric relation based on that formula, with a synthetic sinusoidal orbital phase and ideal local solar time. The full NOAA calculator uses a refraction/solar-disc correction at the horizon and more detailed temporal equations. Its [calculation details](https://gml.noaa.gov/grad/solcalc/calcdetails.html) expressly distinguish computed estimates from actual phenomena and note that the NOAA calculator is no longer actively maintained. We use the primary geometric equation only, not NOAA's operational calculator, predicted time values, code or user location service.

## Bundled synthetic configuration

site/data/bands.json contains nine abstract latitude categories: -75°, -60°, -40°, -23.4°, 0°, 23.4°, 40°, 60° and 75°. These preset values were chosen for classroom contrasts. ±23.4° illustrate the model's tilt latitude; ±40° and ±60° are intermediate examples; ±75° demonstrate continuous daylight/darkness in the ideal model. They are not locations, measured data points or a set of actual observation sites.

The configuration contains fixed model ID, 365-day cycle count, 23.4° approximate axial tilt, source link and precisely typed geographic latitude categories. The loader requires expected IDs and exact numeric values. The application rejects unsupported configuration rather than interpolating or inventing substitute observations.

The experiment generates all outputs locally from this configuration. A nominal model day is an integer from 0 to 364. Model day zero is an ideal equinox, not January 1 or a real date. Calendar dates, longitude, time zones, civil sunrise/sunset timestamps and geographic coordinates are not accepted. The daily modeled solar hour ranges from 0 to 24, where 12 represents an ideal meridian crossing.

The notebook contains only synthetic settings generated from these presets and predefined activities. Its filter compares geometric light duration during an ideal interval, not physical illumination, weather, risk or suitability. Values are displayed rounded for readability; internal arithmetic keeps floating-point precision.

## Limits and scientific literacy

Geometric day length alone does not determine the amount of light reaching a leaf, the onset of flowering, ecosystem change or the safety of an outdoor visit. Actual vegetation patterns depend on species, temperature, moisture, terrain, human land use and other factors. A real satellite-based project must obtain suitable observed datasets, temporal and geographic metadata, atmospheric corrections, sensor quality flags, validated labels and independent evaluation. The current site does none of those things.

The app's original paper-cut mountain landscape and wheel are decorative teaching schematics, not satellite images, official artwork or measured environmental geometry. Original vector art is created for this application. Source attribution is documented in [NOTICE.md](../NOTICE.md).

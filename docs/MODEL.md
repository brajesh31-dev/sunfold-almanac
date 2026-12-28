# Idealized light geometry

## Annual phase and declination

Define D = 365, axial tilt ε = 23.4° and integer day n ∈ [0,364]. Let annual phase λ = 2πn/D. The model solar declination δ satisfies sin δ = sin ε sin λ, so δ = arcsin(sin ε sin λ). The phase starts at an idealized northward equinox, then the northern hemisphere is tilted toward the Sun near n = 91, the second equinox is near n = 183 and the southern maximum near n = 274. These are rounded points of a uniform idealized cycle, not civil dates or exact equinox/solstice dates. The wheel pointer rotates through one full turn along the same phase. The decoration does not represent orbital distance or actual photoperiod distribution.

The source approximate tilt comes from NASA. This reduced annual equation assumes a circular orbit and uniform phase. Actual astronomical ephemerides model variable orbital motion, axis variations and other effects. No actual year is accepted.

## Geometric daily daylight

Let φ be an abstract latitude and h the local ideal solar hour (0–24). The hour angle H = 15°(h−12). The NOAA zenith relation gives cos z = sin φ sin δ + cos φ cos δ cos H. The solar elevation above the geometric horizon is 90°−z = arcsin(sin φ sin δ + cos φ cos δ cos H). Internal trigonometric functions use radians. Values passed into inverse trigonometric functions are clamped to [-1,1] to avoid floating-point domain errors.

At geometric sunrise and sunset cos z = 0. Solving gives cos H₀ = -tan φ tan δ. For values inside [-1,1], the daylight period is symmetric around the model's meridian crossing at hour 12, so daylight length is 24 arccos(-tan φ tan δ)/π hours. When the expression is ≤ -1, the geometric horizon is continuously illuminated in this ideal calculation: day length is 24 hours. When it is ≥ 1, day length is zero. A boundary tangency has measure zero and does not add an interval. The model excludes exact poles, limiting its preset bands to ±75°, making cos φ finite and positive. At equator, length is 12 hours for every model day. Opposite latitude bands at the same δ have complementary durations summing to 24 hours. The noon altitude is 90°−|φ−δ|.

For a normal day length L, the ideal light interval is [12−L/2, 12+L/2]. At continuous darkness, the light interval has zero length. For continuous daylight, it spans the complete daily interval [0,24]. The light strip is directly derived from these endpoints and displays the selected model cursor.

NOAA's actual sunrise relation uses 90.833° zenith to approximate refraction and solar disk extent. Sunfold intentionally uses exactly 90° geometric zenith, without equation-of-time corrections, longitude, timezone, civil timestamps, terrain, weather or atmospheric effects. The hours describe a synthetic mathematical coordinate, not times for a real place.

## Observation-window intersection

An exercise has a start S and duration W, with 0 ≤ S < 24, W > 0 and S+W ≤ 24. The controller limits the duration to the remaining portion of the current model day (and to a six-hour maximum exercise). The pure model additionally rejects any invalid interval.

Let the geometric light interval be [a,b]. The length of intersection is max(0,min(S+W,b)−max(S,a)), except the continuous-dark state is explicitly zero. The modeled dark interval length is W minus that result. Classification is Fully lit when the entire exercise overlaps light, Dark window when none overlaps, and Partly lit otherwise, with a tiny numeric tolerance at boundaries to avoid floating-point noise. For example, equator on day 0 has a 06:00–18:00 geometric interval; an exercise from 05:00–07:00 overlaps one hour of each. These ideal solar-hour values are not clock times.

The notebook records selected abstract band, model day, fixed activity, start, duration, overlap and classification. Duplicates must match all five settings. Up to six entries can be added; each successful addition, removal or clear saves the prior immutable notebook for one undo. Filtering does not mutate it. The selected plant-sketch activity has no botanical computation, input or output. There is no suitability prediction or recommendation to conduct an actual field observation.

## Uncertainty

The model is deliberately a simplified deterministic computation, not measured astronomy. The cited tilt is approximate. We do not assign an error bar or uncertainty claim to its outputs or compare them with observational records. Numerical display precision (two decimal places for duration, one for elevation) is presentation precision alone, not accuracy. A valid use is checking conceptual geometry, testing symmetric patterns and comparing hypothetical scenarios. Actual scheduling, agricultural or real-world safety decisions are outside the intended use.

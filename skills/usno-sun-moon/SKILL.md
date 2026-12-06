# US Naval Observatory Astronomy

Official sun and moon data from the US Naval Observatory: sunrise, sunset, moonrise, moonset and upcoming moon phases.

- **Category:** science
- **Website:** https://aa.usno.navy.mil/data/api
- **API:** https://aa.usno.navy.mil
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### The next moon phases from a date

`science.usno_sun_moon_moon.get` · `GET /api/moon/phases/date` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2026-12-04"` |
| `nump` | no | integer |  |

Example:

```json
{
  "action": "science.usno_sun_moon_moon.get",
  "inputs": {
    "date": "2026-12-04"
  }
}
```

### Sun and moon rise, set and transit times and moon phase for a date and place

`science.usno_sun_moon_sun.get` · `GET /api/rstt/oneday` · passed 3/3 live tests, ~284 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2026-12-04"` |
| `coords` | yes | string | `"38.89,-77.03"` |

Example:

```json
{
  "action": "science.usno_sun_moon_sun.get",
  "inputs": {
    "date": "2026-12-04",
    "coords": "38.89,-77.03"
  }
}
```

## Site map

Crawled 3 page(s) on https://aa.usno.navy.mil.


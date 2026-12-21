# SunriseSunset.io

Sunrise, sunset, dawn, dusk, golden hour and day length for any place on Earth.

- **Category:** travel
- **Website:** https://sunrisesunset.io/api/
- **API:** https://api.sunrisesunset.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Sunrise, sunset and golden hour for a location (today by default)

`travel.sunrisesunset_sun.get` · `GET /json` · passed 3/3 live tests, ~354 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `38.907192` |
| `lng` | yes | number | `-77.036873` |
| `date` | no | string |  |

Example:

```json
{
  "action": "travel.sunrisesunset_sun.get",
  "inputs": {
    "lat": 38.907192,
    "lng": -77.036873
  }
}
```

## Site map

Crawled 3 page(s) on https://sunrisesunset.io.
Forms found: 7 (6 search).
Publishes llms.txt.


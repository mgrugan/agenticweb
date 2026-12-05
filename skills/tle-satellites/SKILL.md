# TLE API (satellite orbits)

Get the current orbital elements of any satellite, such as the International Space Station, for tracking and orbit lessons.

- **Category:** science
- **Website:** https://tle.ivanstanojevic.me
- **API:** https://tle.ivanstanojevic.me
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Orbital elements for a satellite

`science.tle_satellites_space.get` · `GET /api/tle/{id}` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `25544` |

Example:

```json
{
  "action": "science.tle_satellites_space.get",
  "inputs": {
    "id": 25544
  }
}
```

## Site map

Crawled 1 page(s) on https://tle.ivanstanojevic.me.


# NASA JPL Horizons (Solar System bodies)

Look up planets, moons, asteroids, comets and spacecraft in NASA JPL's Horizons system and get their physical and orbital facts.

- **Category:** science
- **Website:** https://ssd-api.jpl.nasa.gov/doc/horizons.html
- **API:** https://ssd.jpl.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a Solar System body's Horizons id by name

`science.us_jpl_horizons_astronomy.get` · `GET /api/horizons_lookup.api` · passed 3/3 live tests, ~268 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sstr` | yes | string | `"ceres"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_jpl_horizons_astronomy.get",
  "inputs": {
    "sstr": "ceres",
    "format": "json"
  }
}
```

### Physical and orbital fact sheet for a body

`science.us_jpl_horizons_astronomy2.get` · `GET /api/horizons.api` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `COMMAND` | yes | string | `"'499'"` |
| `OBJ_DATA` | yes | string | `"YES"` |
| `MAKE_EPHEM` | yes | string | `"NO"` |

Example:

```json
{
  "action": "science.us_jpl_horizons_astronomy2.get",
  "inputs": {
    "format": "json",
    "COMMAND": "'499'",
    "OBJ_DATA": "YES",
    "MAKE_EPHEM": "NO"
  }
}
```

## Site map

Crawled 3 page(s) on https://ssd-api.jpl.nasa.gov.


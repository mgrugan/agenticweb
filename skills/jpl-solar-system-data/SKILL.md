# NASA JPL Solar System Data

Look up asteroids and comets, see which ones are passing close to Earth soon, and list recent fireballs seen in the atmosphere.

- **Category:** science
- **Website:** https://ssd-api.jpl.nasa.gov/
- **API:** https://ssd-api.jpl.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List asteroids passing close to Earth in the next 60 days

`science.jpl_solar_system_dat_space.get` · `GET /cad.api` · passed 3/3 live tests, ~138 ms

Example:

```json
{
  "action": "science.jpl_solar_system_dat_space.get",
  "inputs": {}
}
```

### Get the orbit and details of an asteroid or comet

`science.jpl_solar_system_dat_space2.get` · `GET /sbdb.api` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sstr` | yes | string | `"Ceres"` |

Example:

```json
{
  "action": "science.jpl_solar_system_dat_space2.get",
  "inputs": {
    "sstr": "Ceres"
  }
}
```

### List the most recent fireballs (bright meteors) recorded

`science.jpl_solar_system_dat_space3.get` · `GET /fireball.api` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "science.jpl_solar_system_dat_space3.get",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://ssd-api.jpl.nasa.gov.


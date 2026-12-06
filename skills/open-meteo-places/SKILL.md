# Open-Meteo Places

Find any city, town or place in the world: its coordinates, country, timezone and population.

- **Category:** places
- **Website:** https://open-meteo.com/en/docs/geocoding-api
- **API:** https://geocoding-api.open-meteo.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a place by name

`places.open_meteo_places_place.get` · `GET /v1/search` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Lisbon"` |
| `count` | no | integer | `1` |
| `language` | no | string |  |

Example:

```json
{
  "action": "places.open_meteo_places_place.get",
  "inputs": {
    "name": "Lisbon",
    "count": 1
  }
}
```

## Site map

Crawled 3 page(s) on https://open-meteo.com.
Forms found: 1 (0 search).


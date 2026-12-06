# Eurostat GISCO Geocoder and NUTS Lookup

Geocode European place names, reverse-geocode coordinates, and find which EU statistical region (NUTS code) a point falls in.

- **Category:** places
- **Website:** https://gisco-services.ec.europa.eu/
- **API:** https://gisco-services.ec.europa.eu
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find coordinates for a place name or address

`places.gisco_eu_geocoder_geocoding.search` · `GET /api` · passed 3/3 live tests, ~247 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Berlin"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.gisco_eu_geocoder_geocoding.search",
  "inputs": {
    "q": "Berlin",
    "limit": 3
  }
}
```

### Find the nearest address for coordinates

`places.gisco_eu_geocoder_geocoding.get` · `GET /reverse` · passed 3/3 live tests, ~217 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lon` | yes | number | `13.4` |
| `lat` | yes | number | `52.5` |

Example:

```json
{
  "action": "places.gisco_eu_geocoder_geocoding.get",
  "inputs": {
    "lon": 13.4,
    "lat": 52.5
  }
}
```

### Get the NUTS statistical region codes for a point

`places.gisco_eu_geocoder_nuts.list` · `GET /id/nuts` · passed 3/3 live tests, ~251 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `x` | yes | number | `13.4` |
| `y` | yes | number | `52.5` |
| `year` | no | integer |  |

Example:

```json
{
  "action": "places.gisco_eu_geocoder_nuts.list",
  "inputs": {
    "x": 13.4,
    "y": 52.5
  }
}
```

## Site map

Crawled 1 page(s) on https://gisco-services.ec.europa.eu.


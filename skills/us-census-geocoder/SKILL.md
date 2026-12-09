# US Census Geocoder

Turn a US street address into map coordinates, or find the state, county and census area for a point - useful for local campaigns and territory planning.

- **Category:** places
- **Website:** https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html
- **API:** https://geocoding.geo.census.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Coordinates of a US street address

`places.us_census_geocoder_geocoding.list` · `GET /geocoder/locations/onelineaddress` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `address` | yes | string | `"1600 Pennsylvania Ave NW, Washington, DC"` |
| `benchmark` | yes | string | `"Public_AR_Current"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_census_geocoder_geocoding.list",
  "inputs": {
    "address": "1600 Pennsylvania Ave NW, Washington, DC",
    "benchmark": "Public_AR_Current",
    "format": "json"
  }
}
```

### State, county and census areas at US coordinates

`places.us_census_geocoder_geocoding2.list` · `GET /geocoder/geographies/coordinates` · passed 3/3 live tests, ~345 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `x` | yes | number | `-77.0365` |
| `y` | yes | number | `38.8977` |
| `benchmark` | yes | string | `"Public_AR_Current"` |
| `vintage` | yes | string | `"Current_Current"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_census_geocoder_geocoding2.list",
  "inputs": {
    "x": -77.0365,
    "y": 38.8977,
    "benchmark": "Public_AR_Current",
    "vintage": "Current_Current",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://geocoding.geo.census.gov.


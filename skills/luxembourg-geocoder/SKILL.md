# Luxembourg Geoportail Geocoder

Geocode Luxembourg addresses and find the nearest official address for coordinates.

- **Category:** places
- **Website:** https://wiki.geoportail.lu/doku.php?id=en:api:rest
- **API:** https://apiv4.geoportail.lu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Geocode a Luxembourg address

`places.luxembourg_geocoder_geocoding.get` · `GET /geocode/search` · passed 3/3 live tests, ~502 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `queryString` | yes | string | `"1 rue de la gare Luxembourg"` |

Example:

```json
{
  "action": "places.luxembourg_geocoder_geocoding.get",
  "inputs": {
    "queryString": "1 rue de la gare Luxembourg"
  }
}
```

### Find the nearest Luxembourg address for coordinates

`places.luxembourg_geocoder_geocoding2.get` · `GET /geocode/reverse` · passed 3/3 live tests, ~569 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lon` | yes | number | `6.13` |
| `lat` | yes | number | `49.61` |

Example:

```json
{
  "action": "places.luxembourg_geocoder_geocoding2.get",
  "inputs": {
    "lon": 6.13,
    "lat": 49.61
  }
}
```

## Site map

Crawled 0 page(s) on https://wiki.geoportail.lu.


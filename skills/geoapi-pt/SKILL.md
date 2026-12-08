# GEO API PT (Portugal)

Look up Portuguese postcodes and municipalities: streets, parish, district and coordinates for a postcode, and census facts for a municipality.

- **Category:** places
- **Website:** https://geoapi.pt/
- **API:** https://json.geoapi.pt
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Portuguese postcode

`places.geoapi_pt_postcode.get` · `GET /cp/{postcode}` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"1000-001"` |

Example:

```json
{
  "action": "places.geoapi_pt_postcode.get",
  "inputs": {
    "postcode": "1000-001"
  }
}
```

### Get details and census figures for a municipality

`places.geoapi_pt_municipality.get` · `GET /municipio/{name}` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"lisboa"` |

Example:

```json
{
  "action": "places.geoapi_pt_municipality.get",
  "inputs": {
    "name": "lisboa"
  }
}
```

## Site map

Crawled 3 page(s) on https://geoapi.pt.


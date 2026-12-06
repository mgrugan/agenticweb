# HeartRails Geo API (Japan)

Turn a Japanese postal code into prefecture, city, town and coordinates, or list the cities in a prefecture.

- **Category:** places
- **Website:** https://geoapi.heartrails.com/api.html
- **API:** https://geoapi.heartrails.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Japanese postal code

`places.heartrails_japan_geo_postcode.get` · `GET /api/json` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `method` | yes | string | `"searchByPostal"` |
| `postal` | yes | string | `"1000001"` |

Example:

```json
{
  "action": "places.heartrails_japan_geo_postcode.get",
  "inputs": {
    "method": "searchByPostal",
    "postal": "1000001"
  }
}
```

## Site map

Crawled 3 page(s) on https://geoapi.heartrails.com.


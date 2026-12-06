# Swiss Location Search (geo.admin.ch)

Official Swiss federal map search: find towns, postcodes and addresses in Switzerland with their coordinates.

- **Category:** places
- **Website:** https://api3.geo.admin.ch/services/sdiservices.html#search
- **API:** https://api3.geo.admin.ch
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Swiss places, postcodes and addresses

`places.swiss_geo_search_geocoding.get` · `GET /rest/services/api/SearchServer` · passed 3/3 live tests, ~267 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchText` | yes | string | `"Bern"` |
| `type` | yes | string | `"locations"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "places.swiss_geo_search_geocoding.get",
  "inputs": {
    "searchText": "Bern",
    "type": "locations",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api3.geo.admin.ch.
Publishes llms.txt.


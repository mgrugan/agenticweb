# Canadian Geographical Names (Natural Resources Canada)

Search official Canadian place names and get their province, type and coordinates.

- **Category:** places
- **Website:** https://natural-resources.canada.ca/earth-sciences/geography/geographical-names-board-canada/about-canadian-geographical-names-database/9180
- **API:** https://geogratis.gc.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search place names

`places.ca_geogratis_geoname_canada.search` · `GET /services/geoname/en/geonames.json` · passed 3/3 live tests, ~390 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Ottawa"` |
| `num` | yes | integer | `3` |

Example:

```json
{
  "action": "places.ca_geogratis_geoname_canada.search",
  "inputs": {
    "q": "Ottawa",
    "num": 3
  }
}
```

## Site map

Crawled 0 page(s) on https://natural-resources.canada.ca.


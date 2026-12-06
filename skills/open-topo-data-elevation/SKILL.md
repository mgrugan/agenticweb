# Open Topo Data

Get the height above sea level of any point on Earth, for geography lessons and field-trip planning.

- **Category:** places
- **Website:** https://www.opentopodata.org/api/
- **API:** https://api.opentopodata.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the elevation of a point

`places.open_topo_data_eleva_geography.get` · `GET /v1/srtm90m` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `locations` | yes | string | `"27.9881,86.9250"` |

Example:

```json
{
  "action": "places.open_topo_data_eleva_geography.get",
  "inputs": {
    "locations": "27.9881,86.9250"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.opentopodata.org.
Forms found: 3 (3 search).


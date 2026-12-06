# Vietnam Provinces

List Vietnam's provinces and get the districts inside one, with official codes.

- **Category:** places
- **Website:** https://provinces.open-api.vn/
- **API:** https://provinces.open-api.vn
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All provinces

`places.vn_provinces_open_ap_vietnam.get` · `GET /api/v1/p/` · passed 3/3 live tests, ~382 ms

Example:

```json
{
  "action": "places.vn_provinces_open_ap_vietnam.get",
  "inputs": {}
}
```

### One province with its districts

`places.vn_provinces_open_ap_vietnam2.get` · `GET /api/v1/p/{code}` · passed 3/3 live tests, ~271 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `1` |
| `depth` | yes | integer | `2` |

Example:

```json
{
  "action": "places.vn_provinces_open_ap_vietnam2.get",
  "inputs": {
    "code": 1,
    "depth": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://provinces.open-api.vn.


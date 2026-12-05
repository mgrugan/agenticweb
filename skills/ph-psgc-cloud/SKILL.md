# Philippine Standard Geographic Code

List Philippine regions, provinces and cities with their official PSGC codes.

- **Category:** places
- **Website:** https://psgc.cloud/
- **API:** https://psgc.cloud
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### All regions

`places.ph_psgc_cloud_philippines.list` · `GET /api/regions` · passed 3/3 live tests, ~243 ms

Example:

```json
{
  "action": "places.ph_psgc_cloud_philippines.list",
  "inputs": {}
}
```

### Provinces in a region

`places.ph_psgc_cloud_philippines.get` · `GET /api/regions/{code}/provinces` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"0100000000"` |

Example:

```json
{
  "action": "places.ph_psgc_cloud_philippines.get",
  "inputs": {
    "code": "0100000000"
  }
}
```

## Site map

Crawled 3 page(s) on https://psgc.cloud.


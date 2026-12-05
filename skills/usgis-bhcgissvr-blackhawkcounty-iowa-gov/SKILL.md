# bhcgissvr.blackhawkcounty.iowa.gov

Public records and map data published by bhcgissvr.blackhawkcounty.iowa.gov in the United States: Evansdale Iowa, Cedar Falls, Waterloo.

- **Category:** government
- **Website:** https://bhcgissvr.blackhawkcounty.iowa.gov/server/rest/services
- **API:** https://bhcgissvr.blackhawkcounty.iowa.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by bhcgissvr.blackhawkcounty.iowa.gov

`government.usgis_bhcgissvr_blac_services.list` · `GET /services` · passed 3/3 live tests, ~1053 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bhcgissvr_blac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Evansdale Iowa (bhcgissvr.blackhawkcounty.iowa.gov)

`government.usgis_bhcgissvr_blac_top1.get` · `GET /services/Elections/Evansdale_Iowa/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Evansdale Iowa, published by bhcgissvr.blackhawkcounty.iowa.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bhcgissvr_blac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cedar Falls (bhcgissvr.blackhawkcounty.iowa.gov)

`government.usgis_bhcgissvr_blac_top2.get` · `GET /services/Elections/Cedar_Falls/FeatureServer/0/query` · passed 3/3 live tests, ~381 ms

Cedar Falls, published by bhcgissvr.blackhawkcounty.iowa.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bhcgissvr_blac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Waterloo (bhcgissvr.blackhawkcounty.iowa.gov)

`government.usgis_bhcgissvr_blac_top3.get` · `GET /services/Elections/Waterloo/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Waterloo, published by bhcgissvr.blackhawkcounty.iowa.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bhcgissvr_blac_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://bhcgissvr.blackhawkcounty.iowa.gov.


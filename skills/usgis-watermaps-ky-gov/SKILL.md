# watermaps.ky.gov

Public records and map data published by watermaps.ky.gov in the United States: total brownfield grants with descriptions OFFICIAL, Kentucky Brownfield Inventory Official.

- **Category:** government
- **Website:** https://watermaps.ky.gov/arcgis/rest/services
- **API:** https://watermaps.ky.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by watermaps.ky.gov

`government.usgis_watermaps_ky_services.list` · `GET /services` · passed 3/3 live tests, ~456 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_watermaps_ky_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Total brownfield grants with descriptions OFFICIAL (watermaps.ky.gov)

`government.usgis_watermaps_ky_top1.get` · `GET /services/DEP_EJ_Hub/total_brownfield_grants/FeatureServer/0/query` · passed 3/3 live tests, ~999 ms

total brownfield grants with descriptions OFFICIAL, published by watermaps.ky.gov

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
  "action": "government.usgis_watermaps_ky_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kentucky Brownfield Inventory Official (watermaps.ky.gov)

`government.usgis_watermaps_ky_top2.get` · `GET /services/DEP_EJ_Hub/BrownfieldInventoryOfficial/FeatureServer/0/query` · passed 3/3 live tests, ~556 ms

Kentucky Brownfield Inventory Official, published by watermaps.ky.gov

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
  "action": "government.usgis_watermaps_ky_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://watermaps.ky.gov.


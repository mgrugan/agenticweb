# webgis.bgky.org

Public records and map data published by webgis.bgky.org in the United States: BGKY Impervious Surfaces Parcel Summary, Addresses - Warren County.

- **Category:** government
- **Website:** https://webgis.bgky.org/server/rest/services
- **API:** https://webgis.bgky.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by webgis.bgky.org

`government.usgis_webgis_bgky_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_webgis_bgky_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BGKY Impervious Surfaces Parcel Summary (webgis.bgky.org)

`government.usgis_webgis_bgky_top1.get` · `GET /services/Hosted/BGKY_Impervious_Surfaces_Parcel_Summary/FeatureServer/0/query` · passed 3/3 live tests, ~534 ms

Impervious surfaces summarized to parcels within Bowling Green, Kentucky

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
  "action": "government.usgis_webgis_bgky_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses - Warren County (webgis.bgky.org)

`government.usgis_webgis_bgky_top2.get` · `GET /services/CCPC/CCPC_Address_Point/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Address Point Layer created from CCPC Publicly Available Data.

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
  "action": "government.usgis_webgis_bgky_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://webgis.bgky.org.


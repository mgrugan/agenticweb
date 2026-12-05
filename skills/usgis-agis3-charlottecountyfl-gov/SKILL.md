# Charlotte County

Public records and map data published by Charlotte County in the United States: Charlotte County Commission Districts, Charlotte County Building Permits.

- **Category:** government
- **Website:** https://agis3.charlottecountyfl.gov/arcgis/rest/services
- **API:** https://agis3.charlottecountyfl.gov/arcgis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charlotte County

`government.usgis_agis3_charlott_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_agis3_charlott_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Charlotte County Commission Districts (Charlotte County)

`government.usgis_agis3_charlott_top1.get` · `GET /services/Essentials/CCGISLayers/MapServer/0/query` · passed 3/3 live tests, ~112 ms

Map of Charlotte County, Florida Commission District boundaries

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
  "action": "government.usgis_agis3_charlott_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Charlotte County Building Permits (Charlotte County)

`government.usgis_agis3_charlott_top2.get` · `GET /services/Internal/CCGIS_ComDev_Internal/MapServer/0/query` · passed 3/3 live tests, ~114 ms

Map of Charlotte County, Florida construction permits opened after Jan 1, 2022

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
  "action": "government.usgis_agis3_charlott_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://agis3.charlottecountyfl.gov.


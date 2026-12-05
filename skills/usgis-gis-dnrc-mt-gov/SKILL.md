# Montana Department of Natural Resources and Conservation

Public records and map data published by Montana Department of Natural Resources and Conservation in the United States: WRQS Feature Service - Other Versions Table, Draft Special Flood Hazard Area.

- **Category:** government
- **Website:** https://gis.dnrc.mt.gov/arcgis/rest/services
- **API:** https://gis.dnrc.mt.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Natural Resourc…

`government.usgis_gis_dnrc_mt_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

List the map data services published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dnrc_mt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WRQS Feature Service - Other Versions Table (Montana Department of Natural Re…

`government.usgis_gis_dnrc_mt_top1.get` · `GET /services/WRD/WRQS/FeatureServer/1/query` · passed 3/3 live tests, ~60 ms

Pointer to the Other Versions table in the feature service for the new Water Rights Query System.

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
  "action": "government.usgis_gis_dnrc_mt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Draft Special Flood Hazard Area (Montana Department of Natural Resources and …

`government.usgis_gis_dnrc_mt_top2.get` · `GET /services/WRD/WOB_Floodplain/MapServer/0/query` · passed 3/3 live tests, ~115 ms

Draft Special Flood Hazard Area (SFHA) data for State of Montana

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
  "action": "government.usgis_gis_dnrc_mt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dnrc.mt.gov.


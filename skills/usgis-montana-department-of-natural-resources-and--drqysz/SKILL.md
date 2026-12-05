# Montana Department of Natural Resources and Conservation

Public records and map data published by Montana Department of Natural Resources and Conservation in the United States: Fire Restrictions by Jurisdiction Update - Read Only view, NASF Fire Occurrence Data 2017 - 2019, BLM USFS Protection Line.

- **Category:** government
- **Website:** https://services2.arcgis.com/DRQySz3VhPgOv7Bo/arcgis/rest/services
- **API:** https://services2.arcgis.com/DRQySz3VhPgOv7Bo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Natural Resourc…

`government.usgis_montana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~1020 ms

List the map data services published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Restrictions by Jurisdiction Update - Read Only view (Montana Department…

`government.usgis_montana_depart_top1.get` · `GET /services/Fire_Restrictions_by_Jurisdiction_Update_-_Read_Only_view/FeatureServer/3/query` · passed 3/3 live tests, ~58 ms

Fire Restrictions by Jurisdiction Update Read Only View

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
  "action": "government.usgis_montana_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NASF Fire Occurrence Data 2017 - 2019 (Montana Department of Natural Resource…

`government.usgis_montana_depart_top2.get` · `GET /services/NASF_Fire_Occurrence_Data/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

NASF Fire Occurrence Data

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
  "action": "government.usgis_montana_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BLM USFS Protection Line (Montana Department of Natural Resources and Conserv…

`government.usgis_montana_depart_top3.get` · `GET /services/BLM_USFS_Protection_Line/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

BLM USFS Protection Line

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
  "action": "government.usgis_montana_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montana Department of Natural Resou…

`government.usgis_montana_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fire_Restrictions_by_Jurisdiction_Update_-_Read_Only_view"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_montana_depart_rows.get",
  "inputs": {
    "service": "Fire_Restrictions_by_Jurisdiction_Update_-_Read_Only_view",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.


# Arizona Department of Water Resources

Public records and map data published by Arizona Department of Water Resources in the United States: Water, GWSI Layers, City Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/C34zQ7veRS0V1t04/arcgis/rest/services
- **API:** https://services.arcgis.com/C34zQ7veRS0V1t04/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Department of Water Resources

`government.usgis_arizona_depart_services.list` · `GET /services` · passed 3/3 live tests, ~490 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water (Arizona Department of Water Resources)

`government.usgis_arizona_depart_top1.get` · `GET /services/Water/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

This map service is used by most of the apps. This layer is displayed in the GWSI application.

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
  "action": "government.usgis_arizona_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GWSI Layers (Arizona Department of Water Resources)

`government.usgis_arizona_depart_top2.get` · `GET /services/GWSI_Layers/FeatureServer/1/query` · passed 3/3 live tests, ~170 ms

For use in the GWSI Web Application.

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
  "action": "government.usgis_arizona_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries (Arizona Department of Water Resources)

`government.usgis_arizona_depart_top3.get` · `GET /services/City_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~242 ms

Incorporated City Boundaries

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
  "action": "government.usgis_arizona_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Department of Water Resources

`government.usgis_arizona_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~97 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Water"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_arizona_depart_rows.get",
  "inputs": {
    "service": "Water",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.


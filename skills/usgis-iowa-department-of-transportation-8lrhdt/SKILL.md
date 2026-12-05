# Iowa Department of Transportation

Public records and map data published by Iowa Department of Transportation in the United States: Iowa 511 Winter Road Conditions, 511Incidents RestAreas, Road Weather Information System (RWIS) - Atmospheric Data.

- **Category:** government
- **Website:** https://services.arcgis.com/8lRhdTsQyJpO52F1/arcgis/rest/services
- **API:** https://services.arcgis.com/8lRhdTsQyJpO52F1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Transportation

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~469 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Iowa 511 Winter Road Conditions (Iowa Department of Transportation)

`government.usgis_iowa_departmen_top1.get` · `GET /services/511_IA_Road_Conditions_View/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Iowa 511 Winter Road Conditions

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
  "action": "government.usgis_iowa_departmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 511Incidents RestAreas (Iowa Department of Transportation)

`government.usgis_iowa_departmen_top2.get` · `GET /services/511Incidents_RestAreas/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Iowa 511 incidents for the Rest Area maps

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
  "action": "government.usgis_iowa_departmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Weather Information System (RWIS) - Atmospheric Data (Iowa Department of…

`government.usgis_iowa_departmen_top3.get` · `GET /services/RWIS_Atmospheric_Data_View/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Atmospheric Data from Roadway Weather Information System (RWIS) for Iowa.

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
  "action": "government.usgis_iowa_departmen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Iowa Department of Transportation

`government.usgis_iowa_departmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"511_IA_Road_Conditions_View"` |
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
  "action": "government.usgis_iowa_departmen_rows.get",
  "inputs": {
    "service": "511_IA_Road_Conditions_View",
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


# Town of Yarmouth

Public records and map data published by Town of Yarmouth in the United States: Drainage and Sewer Public Data, Contours 2 Foot, FEMA S FLD HAZ AR.

- **Category:** government
- **Website:** https://services.arcgis.com/e7fCBeHPBHmU4xuE/arcgis/rest/services
- **API:** https://services.arcgis.com/e7fCBeHPBHmU4xuE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Yarmouth

`government.usgis_town_of_yarmou_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_yarmou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Drainage and Sewer Public Data (Town of Yarmouth)

`government.usgis_town_of_yarmou_top1.get` · `GET /services/Drainage_and_Sewer_Public_Data/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Drainage and Sewer Infrastructure for the Town of Yarmouth as a publicly Accessible Dataset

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
  "action": "government.usgis_town_of_yarmou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contours 2 Foot (Town of Yarmouth)

`government.usgis_town_of_yarmou_top2.get` · `GET /services/Contours_2_Foot/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Town of Yarmouth 2 Foot Contours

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
  "action": "government.usgis_town_of_yarmou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA S FLD HAZ AR (Town of Yarmouth)

`government.usgis_town_of_yarmou_top3.get` · `GET /services/FEMA_S_FLD_HAZ_AR/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

FEMA S_FLD_HAZ_AR Layer (Current)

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
  "action": "government.usgis_town_of_yarmou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Yarmouth

`government.usgis_town_of_yarmou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Drainage_and_Sewer_Public_Data"` |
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
  "action": "government.usgis_town_of_yarmou_rows.get",
  "inputs": {
    "service": "Drainage_and_Sewer_Public_Data",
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


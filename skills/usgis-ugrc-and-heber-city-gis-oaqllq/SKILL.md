# UGRC and Heber City GIS

Public records and map data published by UGRC and Heber City GIS in the United States: Heber City Roads, Water System VIEWER, Irrigation System VIEWER.

- **Category:** government
- **Website:** https://services8.arcgis.com/OaQlLqKJW3ki0q5w/arcgis/rest/services
- **API:** https://services8.arcgis.com/OaQlLqKJW3ki0q5w/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by UGRC and Heber City GIS

`government.usgis_ugrc_and_heber_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ugrc_and_heber_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Heber City Roads (UGRC and Heber City GIS)

`government.usgis_ugrc_and_heber_top1.get` · `GET /services/Heber_City_Roads/FeatureServer/31/query` · passed 3/3 live tests, ~146 ms

Pulled from the statewide roads dataset. This dataset is a multi-purpose statewide roads dataset for cartography and range based-address location. This dataset is also used as the base geometry for deriving the GIS-representation of UDOT's highway linear referencing system (LRS). A network analysis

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
  "action": "government.usgis_ugrc_and_heber_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water System VIEWER (UGRC and Heber City GIS)

`government.usgis_ugrc_and_heber_top2.get` · `GET /services/Water_System_VIEWER/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

A service for the Heber City Water System Web Application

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
  "action": "government.usgis_ugrc_and_heber_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Irrigation System VIEWER (UGRC and Heber City GIS)

`government.usgis_ugrc_and_heber_top3.get` · `GET /services/Irrigation_System_VIEWER/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

A service for the Heber City Irrigation System Web Application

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
  "action": "government.usgis_ugrc_and_heber_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by UGRC and Heber City GIS

`government.usgis_ugrc_and_heber_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Heber_City_Roads"` |
| `layer` | yes | integer | `31` |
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
  "action": "government.usgis_ugrc_and_heber_rows.get",
  "inputs": {
    "service": "Heber_City_Roads",
    "layer": 31,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


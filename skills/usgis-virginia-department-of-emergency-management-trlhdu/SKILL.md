# Virginia Department of Emergency Management

Public records and map data published by Virginia Department of Emergency Management in the United States: USA Crime Index - Tract, NVNG Facilities, HurricaneEvacuationRoutes.

- **Category:** government
- **Website:** https://services8.arcgis.com/TrLhDuWxkcSkFAjt/arcgis/rest/services
- **API:** https://services8.arcgis.com/TrLhDuWxkcSkFAjt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Virginia Department of Emergency Mana…

`government.usgis_virginia_depar_services.list` · `GET /services` · passed 3/3 live tests, ~427 ms

List the map data services published by Virginia Department of Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_virginia_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USA Crime Index - Tract (Virginia Department of Emergency Management)

`government.usgis_virginia_depar_top1.get` · `GET /services/USA_Crime_Index_Tract/FeatureServer/7/query` · passed 3/3 live tests, ~133 ms

This layer shows the total crime index in the U.S. in 2022, by tract. ArcGIS Online subscription required.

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
  "action": "government.usgis_virginia_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Virginia Department of Emergency Ma…

`government.usgis_virginia_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Virginia Department of Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"USA_Crime_Index_Tract"` |
| `layer` | yes | integer | `7` |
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
  "action": "government.usgis_virginia_depar_rows.get",
  "inputs": {
    "service": "USA_Crime_Index_Tract",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/NVNG_Facilities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/HurricaneEvacuationRoutes/FeatureServer/0/query`: failed live test: site returned an error


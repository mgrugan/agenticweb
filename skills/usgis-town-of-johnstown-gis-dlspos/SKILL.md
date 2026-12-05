# Town of Johnstown GIS

Public records and map data published by Town of Johnstown GIS in the United States: Johnstown Stormwater Infrastructure, CommDev View, Canal.

- **Category:** government
- **Website:** https://services5.arcgis.com/dLSpoSuiU8QkkRAK/arcgis/rest/services
- **API:** https://services5.arcgis.com/dLSpoSuiU8QkkRAK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Johnstown GIS

`government.usgis_town_of_johnst_services.list` · `GET /services` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_johnst_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Johnstown Stormwater Infrastructure (Town of Johnstown GIS)

`government.usgis_town_of_johnst_top1.get` · `GET /services/Stormwater_Utility_Layers/FeatureServer/367/query` · passed 3/3 live tests, ~159 ms

Stormwater infrastructure layers for the Town of Johnstown, including lines, inlets, manholes, outlets, culverts, basins, channels, and the service area.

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
  "action": "government.usgis_town_of_johnst_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CommDev View (Town of Johnstown GIS)

`government.usgis_town_of_johnst_top2.get` · `GET /services/CommDev_View/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

CommDev_View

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
  "action": "government.usgis_town_of_johnst_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Canal (Town of Johnstown GIS)

`government.usgis_town_of_johnst_top3.get` · `GET /services/Canal/FeatureServer/1109/query` · passed 3/3 live tests, ~142 ms

Canal, published by Town of Johnstown GIS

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
  "action": "government.usgis_town_of_johnst_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Johnstown GIS

`government.usgis_town_of_johnst_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Stormwater_Utility_Layers"` |
| `layer` | yes | integer | `367` |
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
  "action": "government.usgis_town_of_johnst_rows.get",
  "inputs": {
    "service": "Stormwater_Utility_Layers",
    "layer": 367,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.


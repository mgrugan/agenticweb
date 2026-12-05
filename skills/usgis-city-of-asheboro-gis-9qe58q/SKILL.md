# City of Asheboro GIS

Public records and map data published by City of Asheboro GIS in the United States: Asheboro AGOL Utilities, Asheboro AGOL Planning.

- **Category:** government
- **Website:** https://services8.arcgis.com/9QE58QTmzLaWSc9H/arcgis/rest/services
- **API:** https://services8.arcgis.com/9QE58QTmzLaWSc9H/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Asheboro GIS

`government.usgis_city_of_ashebo_services.list` · `GET /services` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_ashebo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Asheboro AGOL Utilities (City of Asheboro GIS)

`government.usgis_city_of_ashebo_top1.get` · `GET /services/Asheboro_AGOL_Utilities/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

City of Asheboro Utility Data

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
  "action": "government.usgis_city_of_ashebo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Asheboro AGOL Planning (City of Asheboro GIS)

`government.usgis_city_of_ashebo_top2.get` · `GET /services/Asheboro_AGOL_Planning/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

City of Asheboro Zoning and Utility Data Sets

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
  "action": "government.usgis_city_of_ashebo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Asheboro GIS

`government.usgis_city_of_ashebo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Asheboro_AGOL_Utilities"` |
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
  "action": "government.usgis_city_of_ashebo_rows.get",
  "inputs": {
    "service": "Asheboro_AGOL_Utilities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


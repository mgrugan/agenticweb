# Franklin County GIS Department

Public records and map data published by Franklin County GIS Department in the United States: FCCBProperty, AGOL GPS Control Points Franklin County Iowa WFL1, Township Boundary.

- **Category:** government
- **Website:** https://services7.arcgis.com/vkK9gWXr5NOvX1LA/arcgis/rest/services
- **API:** https://services7.arcgis.com/vkK9gWXr5NOvX1LA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Franklin County GIS Department

`government.usgis_franklin_count_services.list` · `GET /services` · passed 3/3 live tests, ~886 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_franklin_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGOL GPS Control Points Franklin County Iowa WFL1 (Franklin County GIS Depart…

`government.usgis_franklin_count_top2.get` · `GET /services/AGOL_GPS_Control_Points_Franklin_County_Iowa_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

A point located on the ground by precise surveying.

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
  "action": "government.usgis_franklin_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Township Boundary (Franklin County GIS Department)

`government.usgis_franklin_count_top3.get` · `GET /services/Township_Boundary/FeatureServer/15/query` · passed 3/3 live tests, ~108 ms

This polygon feature class represents the civil township boundaries within Franklin County, Iowa. It provides a framework for jurisdictional and administrative reference, supporting local government operations and geographic analysis.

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
  "action": "government.usgis_franklin_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/FCCBProperty/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


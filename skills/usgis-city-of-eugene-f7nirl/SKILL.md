# City of Eugene

Public records and map data published by City of Eugene in the United States: Parks Single Polygon View, Parks Multi Polygon View, Eugene Zoning.

- **Category:** government
- **Website:** https://services3.arcgis.com/F7NiRLGNbA2hh7gE/arcgis/rest/services
- **API:** https://services3.arcgis.com/F7NiRLGNbA2hh7gE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Eugene

`government.usgis_city_of_eugene_services.list` · `GET /services` · passed 3/3 live tests, ~371 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_eugene_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parks Single Polygon View (City of Eugene)

`government.usgis_city_of_eugene_top1.get` · `GET /services/All_Parks_Single_Polygon_View/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

City of Eugene Parks system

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
  "action": "government.usgis_city_of_eugene_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks Multi Polygon View (City of Eugene)

`government.usgis_city_of_eugene_top2.get` · `GET /services/Parks_Multi_Polygon_View/FeatureServer/0/query` · passed 3/3 live tests, ~188 ms

City of Eugene Parks system. Non-editable view for organizational use.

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
  "action": "government.usgis_city_of_eugene_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Eugene Zoning (City of Eugene)

`government.usgis_city_of_eugene_top3.get` · `GET /services/Eugene_Zoning___Hub/FeatureServer/11/query` · passed 3/3 live tests, ~90 ms

Land located within the Eugene Urban Growth Boundary is zoned to provide areas suitable for certain types of development.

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
  "action": "government.usgis_city_of_eugene_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Eugene

`government.usgis_city_of_eugene_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"All_Parks_Single_Polygon_View"` |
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
  "action": "government.usgis_city_of_eugene_rows.get",
  "inputs": {
    "service": "All_Parks_Single_Polygon_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


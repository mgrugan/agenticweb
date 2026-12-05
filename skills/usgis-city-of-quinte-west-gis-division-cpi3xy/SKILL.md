# City of Quinte West GIS Division

Public records and map data published by City of Quinte West GIS Division in the United States: soils hosted 2019, cemeteries, school board boundary hosted 2019.

- **Category:** government
- **Website:** https://services3.arcgis.com/cpi3xYswHz1VWunb/arcgis/rest/services
- **API:** https://services3.arcgis.com/cpi3xYswHz1VWunb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Quinte West GIS Division

`government.usgis_city_of_quinte_services.list` · `GET /services` · passed 3/3 live tests, ~249 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_quinte_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Soils hosted 2019 (City of Quinte West GIS Division)

`government.usgis_city_of_quinte_top1.get` · `GET /services/soils_hosted_2019/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

Soils for the City of Quinte West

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
  "action": "government.usgis_city_of_quinte_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cemeteries (City of Quinte West GIS Division)

`government.usgis_city_of_quinte_top2.get` · `GET /services/cemeteries/FeatureServer/0/query` · passed 3/3 live tests, ~418 ms

Cemeteries in the City of Quinte West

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
  "action": "government.usgis_city_of_quinte_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School board boundary hosted 2019 (City of Quinte West GIS Division)

`government.usgis_city_of_quinte_top3.get` · `GET /services/school_board_boundary_hosted_2019/FeatureServer/0/query` · passed 3/3 live tests, ~195 ms

City of Quinte West School Public Board Boundary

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
  "action": "government.usgis_city_of_quinte_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Quinte West GIS Division

`government.usgis_city_of_quinte_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"soils_hosted_2019"` |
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
  "action": "government.usgis_city_of_quinte_rows.get",
  "inputs": {
    "service": "soils_hosted_2019",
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


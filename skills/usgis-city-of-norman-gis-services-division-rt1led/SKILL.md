# City of Norman GIS Services Division

Public records and map data published by City of Norman GIS Services Division in the United States: Sewer Gravity Mains, Sewer Force Mains, Sewer Manholes.

- **Category:** government
- **Website:** https://services.arcgis.com/rt1leD4Hj3sLGHNL/arcgis/rest/services
- **API:** https://services.arcgis.com/rt1leD4Hj3sLGHNL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Norman GIS Services Division

`government.usgis_city_of_norman_services.list` · `GET /services` · passed 3/3 live tests, ~708 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_norman_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sewer Gravity Mains (City of Norman GIS Services Division)

`government.usgis_city_of_norman_top1.get` · `GET /services/Sewer_Gravity_Mains/FeatureServer/12/query` · passed 3/3 live tests, ~185 ms

This layer tracks sanitary sewer gravity main lines in the City of Norman.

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
  "action": "government.usgis_city_of_norman_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sewer Force Mains (City of Norman GIS Services Division)

`government.usgis_city_of_norman_top2.get` · `GET /services/Sewer_Force_Mains/FeatureServer/13/query` · passed 3/3 live tests, ~250 ms

This layer tracks sanitary sewer force main lines in the City of Norman.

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
  "action": "government.usgis_city_of_norman_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sewer Manholes (City of Norman GIS Services Division)

`government.usgis_city_of_norman_top3.get` · `GET /services/Sewer_Manholes/FeatureServer/9/query` · passed 3/3 live tests, ~151 ms

This layer tracks sanitary sewer manholes in the City of Norman.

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
  "action": "government.usgis_city_of_norman_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Norman GIS Services Division

`government.usgis_city_of_norman_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~806 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sewer_Gravity_Mains"` |
| `layer` | yes | integer | `12` |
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
  "action": "government.usgis_city_of_norman_rows.get",
  "inputs": {
    "service": "Sewer_Gravity_Mains",
    "layer": 12,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.


# ODOT GIS Management Branch

Public records and map data published by ODOT GIS Management Branch in the United States: County Boundaries, Roadways, Cities.

- **Category:** government
- **Website:** https://services6.arcgis.com/RBtoEUQ2lmN0K3GY/arcgis/rest/services
- **API:** https://services6.arcgis.com/RBtoEUQ2lmN0K3GY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT GIS Management Branch

`government.usgis_odot_gis_manag_services.list` · `GET /services` · passed 3/3 live tests, ~406 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_gis_manag_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundaries (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top1.get` · `GET /services/County_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

County Boundaries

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
  "action": "government.usgis_odot_gis_manag_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roadways (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top2.get` · `GET /services/Roadways/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

This dataset is all of the Functionally Classified Roads in the State of Oklahoma as recognized by the Oklahoma Department of Transportation. This dataset contains an aggregation of attributes from multiple departments to provide a consolidated set of information for any roadway.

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
  "action": "government.usgis_odot_gis_manag_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cities (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top3.get` · `GET /services/Cities/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Cities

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
  "action": "government.usgis_odot_gis_manag_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT GIS Management Branch

`government.usgis_odot_gis_manag_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Boundaries"` |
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
  "action": "government.usgis_odot_gis_manag_rows.get",
  "inputs": {
    "service": "County_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.


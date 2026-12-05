# City of Roseville

Public records and map data published by City of Roseville in the United States: Trail-A-Bration, Roseville Crime Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/yIZWbv8PF0WADSXn/arcgis/rest/services
- **API:** https://services1.arcgis.com/yIZWbv8PF0WADSXn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Roseville

`government.usgis_city_of_rosevi_services.list` · `GET /services` · passed 3/3 live tests, ~612 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_rosevi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Trail-A-Bration (City of Roseville)

`government.usgis_city_of_rosevi_top1.get` · `GET /services/Trailabrations_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Data supporting the Trail-A-Bration Web App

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
  "action": "government.usgis_city_of_rosevi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Roseville

`government.usgis_city_of_rosevi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Trailabrations_Map_WFL1"` |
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
  "action": "government.usgis_city_of_rosevi_rows.get",
  "inputs": {
    "service": "Trailabrations_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/CrimeMapping/FeatureServer/0/query`: failed live test: site returned an error


# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: Prestonsburg Walkability Project, City Streets, KY Roads.

- **Category:** government
- **Website:** https://services5.arcgis.com/dfvAajeAoChwNTWK/arcgis/rest/services
- **API:** https://services5.arcgis.com/dfvAajeAoChwNTWK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_water_resource_services.list` · `GET /services` · passed 3/3 live tests, ~221 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_water_resource_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Prestonsburg Walkability Project (Water Resource Information System (WRIS))

`government.usgis_water_resource_top1.get` · `GET /services/Prestonsburg_Walkability_Project/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

Prestonsburg Walkability Project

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
  "action": "government.usgis_water_resource_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Water Resource Information System (…

`government.usgis_water_resource_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~136 ms

Get rows from any data layer published by Water Resource Information System (WRIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Prestonsburg_Walkability_Project"` |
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
  "action": "government.usgis_water_resource_rows.get",
  "inputs": {
    "service": "Prestonsburg_Walkability_Project",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/City_Streets/FeatureServer/0/query`: failed live test: site returned an error
- `/services/KY_Roads/FeatureServer/0/query`: failed live test: site returned an error


# City of Sioux Falls

Public records and map data published by City of Sioux Falls in the United States: Sioux Falls Growth Boundaries, Bike Trail Closures, City of Sioux Falls Communications Points View.

- **Category:** government
- **Website:** https://services.arcgis.com/YpECgwASS4iMvgsA/arcgis/rest/services
- **API:** https://services.arcgis.com/YpECgwASS4iMvgsA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Sioux Falls

`government.usgis_city_of_sioux_services.list` · `GET /services` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_sioux_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sioux Falls Growth Boundaries (City of Sioux Falls)

`government.usgis_city_of_sioux_top1.get` · `GET /services/Sioux_Falls_Growth_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~205 ms

This feature service contains City of Sioux Falls growth boundaries for various years (2015, 2025, 2040)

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
  "action": "government.usgis_city_of_sioux_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Sioux Falls

`government.usgis_city_of_sioux_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sioux_Falls_Growth_Boundaries"` |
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
  "action": "government.usgis_city_of_sioux_rows.get",
  "inputs": {
    "service": "Sioux_Falls_Growth_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/BikeTrailClosures/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Flooded_Areas_View/FeatureServer/0/query`: failed live test: site returned an error


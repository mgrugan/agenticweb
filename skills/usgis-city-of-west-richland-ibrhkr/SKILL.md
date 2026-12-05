# City of West Richland

Public records and map data published by City of West Richland in the United States: Energov Basemap, Zoning ORD 09 20.

- **Category:** government
- **Website:** https://services5.arcgis.com/iBRHKRPMgv82EjLQ/arcgis/rest/services
- **API:** https://services5.arcgis.com/iBRHKRPMgv82EjLQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of West Richland

`government.usgis_city_of_west_r_services.list` · `GET /services` · passed 3/3 live tests, ~234 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_west_r_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Energov Basemap (City of West Richland)

`government.usgis_city_of_west_r_top1.get` · `GET /services/Energov_Basemap/FeatureServer/0/query` · passed 3/3 live tests, ~344 ms

West Richland Basemap for Energov / Tyler.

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
  "action": "government.usgis_city_of_west_r_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of West Richland

`government.usgis_city_of_west_r_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Energov_Basemap"` |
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
  "action": "government.usgis_city_of_west_r_rows.get",
  "inputs": {
    "service": "Energov_Basemap",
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

- `/services/Zoning_ORD_09_20/FeatureServer/0/query`: failed live test: site returned an error


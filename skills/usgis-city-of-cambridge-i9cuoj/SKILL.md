# City of Cambridge

Public records and map data published by City of Cambridge in the United States: TRIP Datasets, Stonemille Final gdb, Overthrow California.

- **Category:** government
- **Website:** https://services2.arcgis.com/I9cUOJUZvdGAJncI/arcgis/rest/services
- **API:** https://services2.arcgis.com/I9cUOJUZvdGAJncI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Cambridge

`government.usgis_city_of_cambri_services.list` · `GET /services` · passed 3/3 live tests, ~12454 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_cambri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TRIP Datasets (City of Cambridge)

`government.usgis_city_of_cambri_top1.get` · `GET /services/GCFHData/FeatureServer/4/query` · passed 3/3 live tests, ~138 ms

Datasets used in theThrive Regional Infrastructure Portal (TRIP)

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
  "action": "government.usgis_city_of_cambri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Overthrow California (City of Cambridge)

`government.usgis_city_of_cambri_top3.get` · `GET /services/Overthrow_California/FeatureServer/19/query` · passed 3/3 live tests, ~206 ms

Overthrow California, published by City of Cambridge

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
  "action": "government.usgis_city_of_cambri_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Cambridge

`government.usgis_city_of_cambri_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GCFHData"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_city_of_cambri_rows.get",
  "inputs": {
    "service": "GCFHData",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Stonemille_Final_gdb/FeatureServer/0/query`: failed live test: site returned an error


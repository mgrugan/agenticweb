# Seminole County GIS

Public records and map data published by Seminole County GIS in the United States: PrepareSeminole, Inspections and Treatments, Benchmark Vertical Control Points.

- **Category:** government
- **Website:** https://services3.arcgis.com/n4VF6lyYfB5kizho/arcgis/rest/services
- **API:** https://services3.arcgis.com/n4VF6lyYfB5kizho/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Seminole County GIS

`government.usgis_seminole_count_services.list` · `GET /services` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_seminole_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PrepareSeminole (Seminole County GIS)

`government.usgis_seminole_count_top1.get` · `GET /services/PrepareSeminole/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Created for Alan Harris, Emergency Management as a resource for citizens for disaster preparedness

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
  "action": "government.usgis_seminole_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Benchmark Vertical Control Points (Seminole County GIS)

`government.usgis_seminole_count_top3.get` · `GET /services/Benchmark_Vertical_Control_Points/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Benchmark Mapping from Seminole County Florida for the Public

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
  "action": "government.usgis_seminole_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Seminole County GIS

`government.usgis_seminole_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PrepareSeminole"` |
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
  "action": "government.usgis_seminole_count_rows.get",
  "inputs": {
    "service": "PrepareSeminole",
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

## Not used

- `/services/Inspections_and_Treatments/FeatureServer/0/query`: failed live test: site returned an error


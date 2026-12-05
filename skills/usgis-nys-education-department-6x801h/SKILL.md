# NYS Education Department

Public records and map data published by NYS Education Department in the United States: HEALTH MASTER DRUG, 2022 HEALTH MASTER DRUG, REGIONAL SCHOOLS 19.

- **Category:** government
- **Website:** https://services3.arcgis.com/6x801hFkTeoDflcw/arcgis/rest/services
- **API:** https://services3.arcgis.com/6x801hFkTeoDflcw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Education Department

`government.usgis_nys_education_services.list` · `GET /services` · passed 3/3 live tests, ~723 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_education_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HEALTH MASTER DRUG (NYS Education Department)

`government.usgis_nys_education_top1.get` · `GET /services/HEALTH_MASTER_DRUG/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

MASTER HEALTH DATA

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
  "action": "government.usgis_nys_education_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2022 HEALTH MASTER DRUG (NYS Education Department)

`government.usgis_nys_education_top2.get` · `GET /services/2022_HEALTH_MASTER_DRUG/FeatureServer/1/query` · passed 3/3 live tests, ~88 ms

2022 Master Health Data for Overdose Dashboard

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
  "action": "government.usgis_nys_education_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### REGIONAL SCHOOLS 19 (NYS Education Department)

`government.usgis_nys_education_top3.get` · `GET /services/REGIONAL_SCHOOLS_19/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

NYS School Districts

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
  "action": "government.usgis_nys_education_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Education Department

`government.usgis_nys_education_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HEALTH_MASTER_DRUG"` |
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
  "action": "government.usgis_nys_education_rows.get",
  "inputs": {
    "service": "HEALTH_MASTER_DRUG",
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


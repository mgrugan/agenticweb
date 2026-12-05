# ACPF National Hub.

Public records and map data published by ACPF National Hub. in the United States: ACPF WI1501 1502 Impoundment WFL1, ACPF Results Precision Conservation Practice Siting Features, ACPF Results Impoundment Siting Features.

- **Category:** government
- **Website:** https://services7.arcgis.com/702qpRgSpyyOKXNl/arcgis/rest/services
- **API:** https://services7.arcgis.com/702qpRgSpyyOKXNl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ACPF National Hub

`government.usgis_acpf_national_services.list` · `GET /services` · passed 3/3 live tests, ~440 ms

List the map data services published by ACPF National Hub.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_acpf_national_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ACPF WI1501 1502 Impoundment WFL1 (ACPF National Hub.)

`government.usgis_acpf_national_top1.get` · `GET /services/ACPF_WI1501_1502_Impoundment_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

ACPF_WI1501_1502_Impoundment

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
  "action": "government.usgis_acpf_national_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACPF Results Precision Conservation Practice Siting Features (ACPF National H…

`government.usgis_acpf_national_top2.get` · `GET /services/ACPF_Results_Precision_Conservation_Practice_Siting_Features/FeatureServer/17/query` · passed 3/3 live tests, ~167 ms

ACPF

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
  "action": "government.usgis_acpf_national_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACPF Results Impoundment Siting Features (ACPF National Hub.)

`government.usgis_acpf_national_top3.get` · `GET /services/ACPF_Results_Impoundment_Siting_Features/FeatureServer/6/query` · passed 3/3 live tests, ~137 ms

ACPF Results Impoundment Siting Features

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
  "action": "government.usgis_acpf_national_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ACPF National Hub

`government.usgis_acpf_national_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

Get rows from any data layer published by ACPF National Hub.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ACPF_WI1501_1502_Impoundment_WFL1"` |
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
  "action": "government.usgis_acpf_national_rows.get",
  "inputs": {
    "service": "ACPF_WI1501_1502_Impoundment_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.


# California High Speed Rail Authority

Public records and map data published by California High Speed Rail Authority in the United States: Closures and Construction Projects Line Detail (Read-Only), Phases BuildHSR, HSR Statewide Alignment and Stations.

- **Category:** government
- **Website:** https://services3.arcgis.com/rGGp0aiv6Rf11t2H/arcgis/rest/services
- **API:** https://services3.arcgis.com/rGGp0aiv6Rf11t2H/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California High Speed Rail Authority

`government.usgis_california_hig_services.list` · `GET /services` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_hig_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Closures and Construction Projects Line Detail (Read-Only) (California High S…

`government.usgis_california_hig_top1.get` · `GET /services/Closures_and_Construction_Projects_Line_Detail_Read_Only/FeatureServer/3/query` · passed 3/3 live tests, ~111 ms

BuildHSR closures and detours public view- data in this version is read-only.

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
  "action": "government.usgis_california_hig_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Phases BuildHSR (California High Speed Rail Authority)

`government.usgis_california_hig_top2.get` · `GET /services/ALL_CHSRA_MULTIMEDIA_LAYERS/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

California High Speed Rail alignment data by phase.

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
  "action": "government.usgis_california_hig_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HSR Statewide Alignment and Stations (California High Speed Rail Authority)

`government.usgis_california_hig_top3.get` · `GET /services/HSR_Statewide_Alignment/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

HSR Phase I and Phase II alignment. HSR Stations.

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
  "action": "government.usgis_california_hig_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California High Speed Rail Authority

`government.usgis_california_hig_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Closures_and_Construction_Projects_Line_Detail_Read_Only"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_california_hig_rows.get",
  "inputs": {
    "service": "Closures_and_Construction_Projects_Line_Detail_Read_Only",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


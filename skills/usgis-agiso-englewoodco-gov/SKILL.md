# agiso.englewoodco.gov

Public records and map data published by agiso.englewoodco.gov in the United States: Water Mains, Water Main Breaks, McBroom Pipeline.

- **Category:** government
- **Website:** https://agiso.englewoodco.gov/public/rest/services
- **API:** https://agiso.englewoodco.gov/public/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by agiso.englewoodco.gov

`government.usgis_agiso_englewoo_services.list` · `GET /services` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_agiso_englewoo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Mains (agiso.englewoodco.gov)

`government.usgis_agiso_englewoo_top1.get` · `GET /services/Utilities_Water/Water_Mains/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Water Mains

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
  "action": "government.usgis_agiso_englewoo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Main Breaks (agiso.englewoodco.gov)

`government.usgis_agiso_englewoo_top2.get` · `GET /services/Utilities_Maintenance/Water_Main_Breaks/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Water Main Breaks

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
  "action": "government.usgis_agiso_englewoo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### McBroom Pipeline (agiso.englewoodco.gov)

`government.usgis_agiso_englewoo_top3.get` · `GET /services/Utilities_DitchesAndGolfCourse/McBroom_Pipeline/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

McBroom Pipeline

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
  "action": "government.usgis_agiso_englewoo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://agiso.englewoodco.gov.


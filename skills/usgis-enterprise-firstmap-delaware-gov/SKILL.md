# DelDOT

Public records and map data published by DelDOT in the United States: Delaware Boundaries, Delaware Political Boundaries, DNREC Planning and Engineering.

- **Category:** government
- **Website:** https://enterprise.firstmap.delaware.gov/arcgis/rest/services
- **API:** https://enterprise.firstmap.delaware.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DelDOT

`government.usgis_enterprise_fir_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_enterprise_fir_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Delaware Boundaries (DelDOT)

`government.usgis_enterprise_fir_top1.get` · `GET /services/Boundaries/DE_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

This service is comprised of features that represent political boundaries including Municipalities and Municipal Annexations.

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
  "action": "government.usgis_enterprise_fir_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Delaware Political Boundaries (DelDOT)

`government.usgis_enterprise_fir_top2.get` · `GET /services/Boundaries/DE_Political_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

To provide the boundaries for the State of Delaware Senate, House of Representative and Elections Boundaries for use in mapping and analysis.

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
  "action": "government.usgis_enterprise_fir_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNREC Planning and Engineering (DelDOT)

`government.usgis_enterprise_fir_top3.get` · `GET /services/PlanningCadastre/DE_DNREC_Planning_and_Engineering/FeatureServer/0/query` · passed 3/3 live tests, ~1227 ms

Coverages made available by DNREC staff to aid in engineering and planning reviews.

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
  "action": "government.usgis_enterprise_fir_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://enterprise.firstmap.delaware.gov.


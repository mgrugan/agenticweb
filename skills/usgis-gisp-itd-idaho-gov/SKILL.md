# gisp.itd.idaho.gov

Public records and map data published by gisp.itd.idaho.gov in the United States: Mile Post Layers, Highway Performance Monitoring System (HPMS), ITD Boundaries.

- **Category:** government
- **Website:** https://gisp.itd.idaho.gov/server/rest/services
- **API:** https://gisp.itd.idaho.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisp.itd.idaho.gov

`government.usgis_gisp_itd_idaho_services.list` · `GET /services` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisp_itd_idaho_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mile Post Layers (gisp.itd.idaho.gov)

`government.usgis_gisp_itd_idaho_top1.get` · `GET /services/GDWarehouse/MilePostLayers/FeatureServer/0/query` · passed 3/3 live tests, ~6828 ms

This service contains Roads and Highways mile post sign layers that include mile post sign 1-mile and 1/10th mile, which are setup with scale dependencies for symbology and labeling.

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
  "action": "government.usgis_gisp_itd_idaho_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Highway Performance Monitoring System (HPMS) (gisp.itd.idaho.gov)

`government.usgis_gisp_itd_idaho_top2.get` · `GET /services/GDWarehouse/HPMS/FeatureServer/0/query` · passed 3/3 live tests, ~1830 ms

This service contains Roads and Highways Highway Performance Monitoring System (HPMS) layers.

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
  "action": "government.usgis_gisp_itd_idaho_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ITD Boundaries (gisp.itd.idaho.gov)

`government.usgis_gisp_itd_idaho_top3.get` · `GET /services/GDWarehouse/ITD_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~1037 ms

This service contains Idaho Transportation Department's (ITD) foreman area, maintenance district, and district boundaries for the state of Idaho.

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
  "action": "government.usgis_gisp_itd_idaho_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisp.itd.idaho.gov.


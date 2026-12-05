# gis.co.ym.mn.gov

Public records and map data published by gis.co.ym.mn.gov in the United States: CadastralReference, Public Water Resources, Conservation Easements.

- **Category:** government
- **Website:** https://gis.co.ym.mn.gov/arcgis/rest/services
- **API:** https://gis.co.ym.mn.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.ym.mn.gov

`government.usgis_gis_ym_mn_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ym_mn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CadastralReference (gis.co.ym.mn.gov)

`government.usgis_gis_ym_mn_top1.get` · `GET /services/Assessors/CadastralReference/FeatureServer/0/query` · passed 3/3 live tests, ~49 ms

This dataset contains a series of features used to describe the cadastral reference system (PLSS, Control, etc.).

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
  "action": "government.usgis_gis_ym_mn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Water Resources (gis.co.ym.mn.gov)

`government.usgis_gis_ym_mn_top2.get` · `GET /services/WaterResources/PublicWaterResources/FeatureServer/0/query` · passed 3/3 live tests, ~56 ms

Published layers for the public waters in Minnesota; watercourses and basins.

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
  "action": "government.usgis_gis_ym_mn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Conservation Easements (gis.co.ym.mn.gov)

`government.usgis_gis_ym_mn_top3.get` · `GET /services/WaterResources/ConservationEasements/FeatureServer/0/query` · passed 3/3 live tests, ~56 ms

Published layer of conservation easements for the State of Minnesota.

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
  "action": "government.usgis_gis_ym_mn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.ym.mn.gov.


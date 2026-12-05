# Metropolitan Police Department

Public records and map data published by Metropolitan Police Department in the United States: Advisory Neighborhood Commissions from 2023, My Out of School Time (MOST-DC), Hospital Areas.

- **Category:** government
- **Website:** https://maps2.dcgis.dc.gov/dcgis/rest/services
- **API:** https://maps2.dcgis.dc.gov/dcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Metropolitan Police Department

`government.usgis_maps2_dcgis_dc_services.list` · `GET /services` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps2_dcgis_dc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Advisory Neighborhood Commissions from 2023 (Metropolitan Police Department)

`government.usgis_maps2_dcgis_dc_top1.get` · `GET /services/DCGIS_DATA/Administrative_Other_Boundaries_WebMercator/MapServer/54/query` · passed 3/3 live tests, ~484 ms

Advisory Neighborhood Commission boundaries effective January 1, 2023.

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
  "action": "government.usgis_maps2_dcgis_dc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### My Out of School Time (MOST-DC) (Metropolitan Police Department)

`government.usgis_maps2_dcgis_dc_top2.get` · `GET /services/DCGIS_DATA/Education_WebMercator/MapServer/0/query` · passed 3/3 live tests, ~74 ms

This dataset includes School base, Community based and Parks & Rec based Afterschool programs.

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
  "action": "government.usgis_maps2_dcgis_dc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hospital Areas (Metropolitan Police Department)

`government.usgis_maps2_dcgis_dc_top3.get` · `GET /services/DCGIS_DATA/Health_WebMercator/MapServer/0/query` · passed 3/3 live tests, ~730 ms

This data is used for the planning and management of Washington, D.C. by local government agencies.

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
  "action": "government.usgis_maps2_dcgis_dc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps2.dcgis.dc.gov.


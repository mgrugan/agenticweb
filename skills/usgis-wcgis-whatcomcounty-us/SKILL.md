# Whatcom County

Public records and map data published by Whatcom County in the United States: Tax Parcels, Whatcom Roads, FEMA Flood.

- **Category:** government
- **Website:** https://wcgis.whatcomcounty.us/arcgis/rest/services
- **API:** https://wcgis.whatcomcounty.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Whatcom County

`government.usgis_wcgis_whatcomc_services.list` · `GET /services` · passed 3/3 live tests, ~161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wcgis_whatcomc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcels (Whatcom County)

`government.usgis_wcgis_whatcomc_top1.get` · `GET /services/EnterprisePublishing/WhatcomCo_Property/MapServer/0/query` · passed 3/3 live tests, ~136 ms

Whatcom County, WA Assessor Tax Parcels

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
  "action": "government.usgis_wcgis_whatcomc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Whatcom Roads (Whatcom County)

`government.usgis_wcgis_whatcomc_top2.get` · `GET /services/EnterprisePublishing/WhatcomCo_Transportation/MapServer/0/query` · passed 3/3 live tests, ~134 ms

Whatcom County, WA Roads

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
  "action": "government.usgis_wcgis_whatcomc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Flood (Whatcom County)

`government.usgis_wcgis_whatcomc_top3.get` · `GET /services/EnterprisePublishing/WhatcomCo_Environmental/MapServer/0/query` · passed 3/3 live tests, ~191 ms

Fema 100 Yr Floodplain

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
  "action": "government.usgis_wcgis_whatcomc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://wcgis.whatcomcounty.us.


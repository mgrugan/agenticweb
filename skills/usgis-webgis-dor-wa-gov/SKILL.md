# Washington State Department of Revenue

Public records and map data published by Washington State Department of Revenue in the United States: City Boundaries, Washington State Sales and Use Tax Location Code Boundaries.

- **Category:** government
- **Website:** https://webgis.dor.wa.gov/arcgis/rest/services
- **API:** https://webgis.dor.wa.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Revenue

`government.usgis_webgis_dor_wa_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_webgis_dor_wa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundaries (Washington State Department of Revenue)

`government.usgis_webgis_dor_wa_top1.get` · `GET /services/Ref/Cities/MapServer/0/query` · passed 3/3 live tests, ~170 ms

Current City Boundary layer used across Revenue related services and applications. This data is updated the first day of January, April, and July; reflecting the quarterly rate change schedule per RCW 82.15.055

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
  "action": "government.usgis_webgis_dor_wa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Washington State Sales and Use Tax Location Code Boundaries (Washington State…

`government.usgis_webgis_dor_wa_top2.get` · `GET /services/Programs/WADOR_SalesTax/MapServer/0/query` · passed 3/3 live tests, ~297 ms

Detailed Washington State boundaries defining sales and use tax location codes, enabling accurate tax calculations and jurisdiction mapping.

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
  "action": "government.usgis_webgis_dor_wa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://webgis.dor.wa.gov.
Publishes llms.txt.


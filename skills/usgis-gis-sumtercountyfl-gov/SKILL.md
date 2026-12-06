# Sumter County GIS

Public records and map data published by Sumter County GIS in the United States: Webster Zoning.

- **Category:** government
- **Website:** https://gis.sumtercountyfl.gov/sumtergis/rest/services
- **API:** https://gis.sumtercountyfl.gov/sumtergis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sumter County GIS

`government.usgis_gis_sumtercoun_services.list` · `GET /services` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sumtercoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Webster Zoning (Sumter County GIS)

`government.usgis_gis_sumtercoun_top1.get` · `GET /services/Interactive/FLU_Zoning/MapServer/0/query` · passed 3/3 live tests, ~4580 ms

Zoning and permitted land uses in the City of Webster.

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
  "action": "government.usgis_gis_sumtercoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.sumtercountyfl.gov.


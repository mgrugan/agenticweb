# NBMG

Public records and map data published by NBMG in the United States: NVDirectUseSites.

- **Category:** government
- **Website:** https://web2.nbmg.unr.edu/arcgis/rest/services
- **API:** https://web2.nbmg.unr.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NBMG

`government.usgis_web2_nbmg_unr_services.list` · `GET /services` · passed 3/3 live tests, ~579 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_web2_nbmg_unr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NVDirectUseSites (NBMG)

`government.usgis_web2_nbmg_unr_top1.get` · `GET /services/NV_Data/NVDirectUseSites/MapServer/0/query` · passed 3/3 live tests, ~2004 ms

Geothermal direct use sites in Nevada.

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
  "action": "government.usgis_web2_nbmg_unr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://web2.nbmg.unr.edu.


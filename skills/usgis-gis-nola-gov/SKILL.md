# gis.nola.gov

Public records and map data published by gis.nola.gov in the United States: COVID Census Tract Information, Open311Cases - OPCD - fromJB.

- **Category:** government
- **Website:** https://gis.nola.gov/arcgis/rest/services
- **API:** https://gis.nola.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.nola.gov

`government.usgis_gis_nola_services.list` · `GET /services` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_nola_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID Census Tract Information (gis.nola.gov)

`government.usgis_gis_nola_top1.get` · `GET /services/apps/LDH_Data/MapServer/0/query` · passed 3/3 live tests, ~100 ms

A web layer of Orleans Parish census tract information as it pertains to COVID-19.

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
  "action": "government.usgis_gis_nola_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.nola.gov.

## Not used

- `/services/apps/Open311Cases/MapServer/0/query`: failed live test: timeout


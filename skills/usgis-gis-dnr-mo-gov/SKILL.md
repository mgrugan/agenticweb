# gis.dnr.mo.gov

Public records and map data published by gis.dnr.mo.gov in the United States: Oil and Gas Wells, Dams - regulated, MODNR Lands.

- **Category:** government
- **Website:** https://gis.dnr.mo.gov/host/rest/services
- **API:** https://gis.dnr.mo.gov/host/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dnr.mo.gov

`government.usgis_gis_dnr_mo_services.list` · `GET /services` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dnr_mo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oil and Gas Wells (gis.dnr.mo.gov)

`government.usgis_gis_dnr_mo_top1.get` · `GET /services/geology/oil_gas_wells/MapServer/0/query` · passed 3/3 live tests, ~884 ms

Oil and Gas Wells, published by gis.dnr.mo.gov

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
  "action": "government.usgis_gis_dnr_mo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dams - regulated (gis.dnr.mo.gov)

`government.usgis_gis_dnr_mo_top2.get` · `GET /services/water/dams/MapServer/0/query` · passed 3/3 live tests, ~488 ms

Regulated dams in Missouri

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
  "action": "government.usgis_gis_dnr_mo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MODNR Lands (gis.dnr.mo.gov)

`government.usgis_gis_dnr_mo_top3.get` · `GET /services/boundary/modnr_land/MapServer/0/query` · passed 3/3 live tests, ~1601 ms

MODNR Lands, published by gis.dnr.mo.gov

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
  "action": "government.usgis_gis_dnr_mo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dnr.mo.gov.


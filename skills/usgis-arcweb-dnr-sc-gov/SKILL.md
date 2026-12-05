# SCDNR Marine Resources Division

Public records and map data published by SCDNR Marine Resources Division in the United States: SCDNROyster2015Live, South Carolina HUCS 8 12.

- **Category:** government
- **Website:** https://arcweb.dnr.sc.gov/server/rest/services
- **API:** https://arcweb.dnr.sc.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SCDNR Marine Resources Division

`government.usgis_arcweb_dnr_sc_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcweb_dnr_sc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SCDNROyster2015Live (SCDNR Marine Resources Division)

`government.usgis_arcweb_dnr_sc_top1.get` · `GET /services/Hosted/SCDNROyster2015Live/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Intertidal oyster reefs throughout the state of South Carolina.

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
  "action": "government.usgis_arcweb_dnr_sc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### South Carolina HUCS 8 12 (SCDNR Marine Resources Division)

`government.usgis_arcweb_dnr_sc_top2.get` · `GET /services/Hosted/South_Carolina_HUCS_8_12/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

USGS Watershed Boundary Dataset HUC 8, 10, and 12 published with scale-dependent appearance and labeling.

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
  "action": "government.usgis_arcweb_dnr_sc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcweb.dnr.sc.gov.


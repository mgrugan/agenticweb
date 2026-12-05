# gis.linncountyiowa.gov

Public records and map data published by gis.linncountyiowa.gov in the United States: Historic 2010 Contour (2ft), Historic 2005 Contour (5ft), Historic 2000 Contour (5ft).

- **Category:** government
- **Website:** https://gis.linncountyiowa.gov/ags/rest/services
- **API:** https://gis.linncountyiowa.gov/ags/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.linncountyiowa.gov

`government.usgis_gis_linncounty_services.list` · `GET /services` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_linncounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Historic 2010 Contour (2ft) (gis.linncountyiowa.gov)

`government.usgis_gis_linncounty_top1.get` · `GET /services/Hosted/Contour2010_2ft/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Historic (2010) Topographic 2 foot Contours of Linn County, Iowa.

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
  "action": "government.usgis_gis_linncounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic 2005 Contour (5ft) (gis.linncountyiowa.gov)

`government.usgis_gis_linncounty_top2.get` · `GET /services/Hosted/Contour2005_5ft/FeatureServer/0/query` · passed 3/3 live tests, ~42 ms

Historic (2005) Topographic 5 foot Contours of Linn County, Iowa.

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
  "action": "government.usgis_gis_linncounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic 2000 Contour (5ft) (gis.linncountyiowa.gov)

`government.usgis_gis_linncounty_top3.get` · `GET /services/Hosted/Contour2000_5ft/FeatureServer/0/query` · passed 3/3 live tests, ~42 ms

Historic (2000) Topographic 5 foot Contours of Linn County, Iowa.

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
  "action": "government.usgis_gis_linncounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.linncountyiowa.gov.


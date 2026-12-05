# New York State Department of Transportation

Public records and map data published by New York State Department of Transportation in the United States: NYSDOT Structures, NYSDOT Certified Business Enterprises.

- **Category:** government
- **Website:** https://gisportalny.dot.ny.gov/hostingny/rest/services
- **API:** https://gisportalny.dot.ny.gov/hostingny/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State Department of Transpor…

`government.usgis_gisportalny_do_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

List the map data services published by New York State Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportalny_do_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NYSDOT Structures (New York State Department of Transportation)

`government.usgis_gisportalny_do_top1.get` · `GET /services/Asset/NYSDOT_Structures/FeatureServer/0/query` · passed 3/3 live tests, ~217 ms

NYSDOT Bridge Inventory Terms of Use: You are welcome to freely download and use this NYS Department of Transportation web service and its content as long as you abide by these Terms of Use, which constitute a contract between you and the State.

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
  "action": "government.usgis_gisportalny_do_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYSDOT Certified Business Enterprises (New York State Department of Transport…

`government.usgis_gisportalny_do_top2.get` · `GET /services/Projects/Certified_Business_Enterprise/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Certified Business Enterprise directory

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
  "action": "government.usgis_gisportalny_do_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportalny.dot.ny.gov.


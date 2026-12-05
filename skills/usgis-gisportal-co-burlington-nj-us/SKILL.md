# gisportal.co.burlington.nj.us

Public records and map data published by gisportal.co.burlington.nj.us in the United States: Fairgrounds Search FF Attractions, Fairgrounds Search Buildings Pt, Fairgrounds Search FF Midway.

- **Category:** government
- **Website:** https://gisportal.co.burlington.nj.us/hosting/rest/services
- **API:** https://gisportal.co.burlington.nj.us/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportal.co.burlington.nj.us

`government.usgis_gisportal_burl_services.list` · `GET /services` · passed 3/3 live tests, ~603 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_burl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fairgrounds Search FF Attractions (gisportal.co.burlington.nj.us)

`government.usgis_gisportal_burl_top1.get` · `GET /services/Fairgrounds_Search_FF_Attractions/FeatureServer/0/query` · passed 3/3 live tests, ~1289 ms

This feature service is for searching for Attractions at Burlington County's Farm Fair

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
  "action": "government.usgis_gisportal_burl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fairgrounds Search FF Midway (gisportal.co.burlington.nj.us)

`government.usgis_gisportal_burl_top3.get` · `GET /services/Fairgrounds_Search_FF_Midway/FeatureServer/0/query` · passed 3/3 live tests, ~563 ms

This purpose of feature service is to support searching for features at the Burlington County, NJ Farm Fair Midway amusement rides, food stands, and game stands.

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
  "action": "government.usgis_gisportal_burl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gisportal.co.burlington.nj.us

`government.usgis_gisportal_burl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fairgrounds_Search_FF_Attractions"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_gisportal_burl_rows.get",
  "inputs": {
    "service": "Fairgrounds_Search_FF_Attractions",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal.co.burlington.nj.us.

## Not used

- `/services/Fairgrounds_Search_Buildings_Pt/FeatureServer/0/query`: failed live test: timeout


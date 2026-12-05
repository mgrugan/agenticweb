# gis.minnehahacounty.gov

Public records and map data published by gis.minnehahacounty.gov in the United States: Contours, School Districts.

- **Category:** government
- **Website:** https://gis.minnehahacounty.gov/minnemap/rest/services
- **API:** https://gis.minnehahacounty.gov/minnemap/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.minnehahacounty.gov

`government.usgis_gis_minnehahac_services.list` · `GET /services` · passed 3/3 live tests, ~355 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_minnehahac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Contours (gis.minnehahacounty.gov)

`government.usgis_gis_minnehahac_top1.get` · `GET /services/MinnEmap/Contours/MapServer/0/query` · passed 3/3 live tests, ~1086 ms

4 Foot Contours for Minnehaha County, South Dakota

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
  "action": "government.usgis_gis_minnehahac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Districts (gis.minnehahacounty.gov)

`government.usgis_gis_minnehahac_top2.get` · `GET /services/MinnEmap/GovernmentPLSS/MapServer/1/query` · passed 3/3 live tests, ~130 ms

School Districts within Minnehaha County, South Dakota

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
  "action": "government.usgis_gis_minnehahac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.minnehahacounty.gov.


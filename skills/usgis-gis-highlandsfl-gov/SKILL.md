# gis.highlandsfl.gov

Public records and map data published by gis.highlandsfl.gov in the United States: Road Centerline (rest) - FDOT Functional Class.

- **Category:** government
- **Website:** https://gis.highlandsfl.gov/server/rest/services
- **API:** https://gis.highlandsfl.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.highlandsfl.gov

`government.usgis_gis_highlandsf_services.list` · `GET /services` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_highlandsf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Centerline (rest) - FDOT Functional Class (gis.highlandsfl.gov)

`government.usgis_gis_highlandsf_top1.get` · `GET /services/Layers/Road_Centerline/FeatureServer/0/query` · passed 3/3 live tests, ~449 ms

Road centerlines in Highlands County, FL symbolized by FDOT functional classification.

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
  "action": "government.usgis_gis_highlandsf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.highlandsfl.gov.


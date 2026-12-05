# Yolo County GIS Cooperative

Public records and map data published by Yolo County GIS Cooperative in the United States: Parcels, Address Points, Yolo County Parks Boundaries.

- **Category:** government
- **Website:** https://gis.yolocounty.gov/ext/rest/services
- **API:** https://gis.yolocounty.gov/ext/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Yolo County GIS Cooperative

`government.usgis_gis_yolocounty_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_yolocounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Yolo County GIS Cooperative)

`government.usgis_gis_yolocounty_top1.get` · `GET /services/Public/Parcels_Public/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Publicly shared parcels. This is a live feature service, but the underlying data is updated once a week on Mondays.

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
  "action": "government.usgis_gis_yolocounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (Yolo County GIS Cooperative)

`government.usgis_gis_yolocounty_top2.get` · `GET /services/Public/Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Countywide address point data for Yolo County, California, supporting address lookup, mapping, and location reference.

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
  "action": "government.usgis_gis_yolocounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Yolo County Parks Boundaries (Yolo County GIS Cooperative)

`government.usgis_gis_yolocounty_top3.get` · `GET /services/Public/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Polygon features for Yolo County park boundaries and related park facilities, including facility details, amenities, operating information, and jurisdiction.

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
  "action": "government.usgis_gis_yolocounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.yolocounty.gov.


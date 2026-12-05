# tconline.co.thurston.wa.us

Public records and map data published by tconline.co.thurston.wa.us in the United States: Thurston Parcels, Thurston Urban Growth Areas.

- **Category:** government
- **Website:** https://tconline.co.thurston.wa.us/server/rest/services
- **API:** https://tconline.co.thurston.wa.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by tconline.co.thurston.wa.us

`government.usgis_tconline_thurs_services.list` · `GET /services` · passed 3/3 live tests, ~483 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tconline_thurs_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Thurston Parcels (tconline.co.thurston.wa.us)

`government.usgis_tconline_thurs_top1.get` · `GET /services/Common_Layers/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Data set is used to provide a seamless map of property ownership in Thurston County.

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
  "action": "government.usgis_tconline_thurs_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Thurston Urban Growth Areas (tconline.co.thurston.wa.us)

`government.usgis_tconline_thurs_top2.get` · `GET /services/ThurstonExt/Thurston_UGA/FeatureServer/0/query` · passed 3/3 live tests, ~566 ms

This layer is used to display the Urban Growth Areas as defined in the Thurston County Comprehensive Plan, Chapter Two – Land Use, Section II and the identified urban growth areas found in the Comp Plan Map Attachment M-14. Adopted in 2015.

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
  "action": "government.usgis_tconline_thurs_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://tconline.co.thurston.wa.us.


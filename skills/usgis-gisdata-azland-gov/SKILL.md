# Arizona State Land Department

Public records and map data published by Arizona State Land Department in the United States: Arizona State Trust Land Mineral Parcels, Arizona State Trust Land Parcels, Arizona State Trust Land Rights of Way (ROW).

- **Category:** government
- **Website:** https://gisdata.azland.gov/server/rest/services
- **API:** https://gisdata.azland.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona State Land Department

`government.usgis_gisdata_azland_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisdata_azland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arizona State Trust Land Mineral Parcels (Arizona State Land Department)

`government.usgis_gisdata_azland_top1.get` · `GET /services/ASLD/Arizona_State_Trust_Land_Mineral_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~890 ms

This data set represents Arizona state trust parcels available for mineral leases and preliminarily unleased mineral allotment. It is maintained by ASLD and is updated monthly.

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
  "action": "government.usgis_gisdata_azland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arizona State Trust Land Parcels (Arizona State Land Department)

`government.usgis_gisdata_azland_top2.get` · `GET /services/ASLD/Arizona_State_Trust_Land_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~1341 ms

This data set represents surface state trust parcels in Arizona. It is maintained by ASLD and is updated monthly.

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
  "action": "government.usgis_gisdata_azland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arizona State Trust Land Rights of Way (ROW) (Arizona State Land Department)

`government.usgis_gisdata_azland_top3.get` · `GET /services/ASLD/Arizona_State_Trust_Land_Rights_of_Way_Lease_Parcels__ROW_/FeatureServer/0/query` · passed 3/3 live tests, ~4533 ms

This data set represents rights of way related to Arizona state trust land. It is maintained by ASLD and is updated monthly.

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
  "action": "government.usgis_gisdata_azland_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisdata.azland.gov.


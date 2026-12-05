# gis.rockislandcountyil.gov

Public records and map data published by gis.rockislandcountyil.gov in the United States: STREETS NEW, AddressPoints, Railroads.

- **Category:** government
- **Website:** https://gis.rockislandcountyil.gov/arcgis/rest/services
- **API:** https://gis.rockislandcountyil.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.rockislandcountyil.gov

`government.usgis_gis_rockisland_services.list` · `GET /services` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_rockisland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### STREETS NEW (gis.rockislandcountyil.gov)

`government.usgis_gis_rockisland_top1.get` · `GET /services/Hosted/STREETS_NEW/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Street Centerline feature service for Rock Island County, IL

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
  "action": "government.usgis_gis_rockisland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AddressPoints (gis.rockislandcountyil.gov)

`government.usgis_gis_rockisland_top2.get` · `GET /services/Hosted/AddressPoints/FeatureServer/0/query` · passed 3/3 live tests, ~35 ms

Address Points feature service for Rock Island County, IL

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
  "action": "government.usgis_gis_rockisland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Railroads (gis.rockislandcountyil.gov)

`government.usgis_gis_rockisland_top3.get` · `GET /services/Hosted/TransportationCo/FeatureServer/0/query` · passed 3/3 live tests, ~35 ms

Railroads in Rock Island County, IL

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
  "action": "government.usgis_gis_rockisland_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.rockislandcountyil.gov.


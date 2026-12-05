# Source: U.S. Census Bureau

Public records and map data published by Source: U.S. Census Bureau in the United States: Places (Mature Support), Federal American Indian Reservations (U.S. Census), Census 2020 - Blocks - Nevada County, California.

- **Category:** government
- **Website:** https://tigerweb.geo.census.gov/arcgis/rest/services
- **API:** https://tigerweb.geo.census.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Source: U.S. Census Bureau

`government.usgis_tigerweb_geo_c_services.list` · `GET /services` · passed 3/3 live tests, ~455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tigerweb_geo_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Places (Mature Support) (Source: U.S. Census Bureau)

`government.usgis_tigerweb_geo_c_top1.get` · `GET /services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/0/query` · passed 3/3 live tests, ~60 ms

Important Note: This item is in mature support as of July, 2023 and will be retired in November, 2023. A new version of this item is available for your use. Esri recommends updating your maps and apps to use the new version.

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
  "action": "government.usgis_tigerweb_geo_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Federal American Indian Reservations (U.S. Census) (Source: U.S. Census Bureau)

`government.usgis_tigerweb_geo_c_top2.get` · `GET /services/TIGERweb/AIANNHA/MapServer/0/query` · passed 3/3 live tests, ~646 ms

Federal American Indian Reservations. TIGER/Line Shapefile, 2016, nation, U.S., Current American Indian/Alaska Native/Native Hawaiian Areas National (AIANNH) National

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
  "action": "government.usgis_tigerweb_geo_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Census 2020 - Blocks - Nevada County, California (Source: U.S. Census Bureau)

`government.usgis_tigerweb_geo_c_top3.get` · `GET /services/Census2020/tigerWMS_Census2020/MapServer/0/query` · passed 3/3 live tests, ~588 ms

Census 2020 Blocks for Nevada County, California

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
  "action": "government.usgis_tigerweb_geo_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://tigerweb.geo.census.gov.


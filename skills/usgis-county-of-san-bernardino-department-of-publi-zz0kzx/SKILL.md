# County of San Bernardino Department of Public Works GIS

Public records and map data published by County of San Bernardino Department of Public Works GIS in the United States: TownshipsAndSections, WAP MAP FB v13 WFL1, CountyBoundary.

- **Category:** government
- **Website:** https://services.arcgis.com/ZZ0KZXZVmgB1v555/arcgis/rest/services
- **API:** https://services.arcgis.com/ZZ0KZXZVmgB1v555/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of San Bernardino Department o…

`government.usgis_county_of_san_services.list` · `GET /services` · passed 3/3 live tests, ~468 ms

List the map data services published by County of San Bernardino Department of Public Works GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_san_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TownshipsAndSections (County of San Bernardino Department of Public Works GIS)

`government.usgis_county_of_san_top1.get` · `GET /services/TownshipsAndSections/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

County of San Bernardino Surveyor's office PLSS Index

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
  "action": "government.usgis_county_of_san_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WAP MAP FB v13 WFL1 (County of San Bernardino Department of Public Works GIS)

`government.usgis_county_of_san_top2.get` · `GET /services/WAP_MAP_FB_v13_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~133 ms

CGW dev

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
  "action": "government.usgis_county_of_san_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CountyBoundary (County of San Bernardino Department of Public Works GIS)

`government.usgis_county_of_san_top3.get` · `GET /services/CountyBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

San Bernardino County Boundary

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
  "action": "government.usgis_county_of_san_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of San Bernardino Department…

`government.usgis_county_of_san_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

Get rows from any data layer published by County of San Bernardino Department of Public Works GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TownshipsAndSections"` |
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
  "action": "government.usgis_county_of_san_rows.get",
  "inputs": {
    "service": "TownshipsAndSections",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.


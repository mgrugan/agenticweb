# DeKalb County GIS Department

Public records and map data published by DeKalb County GIS Department in the United States: Doraville Boundary, Doraville Zoning 2023, Daily Incidents WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/HPK9d3vzjakSFUjJ/arcgis/rest/services
- **API:** https://services5.arcgis.com/HPK9d3vzjakSFUjJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DeKalb County GIS Department

`government.usgis_dekalb_county_services.list` · `GET /services` · passed 3/3 live tests, ~415 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dekalb_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Doraville Boundary (DeKalb County GIS Department)

`government.usgis_dekalb_county_top1.get` · `GET /services/DoravilleBoundary01122021/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

The data shows the legal boundaries of the municipalies in DeKalb County, GA.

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
  "action": "government.usgis_dekalb_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Doraville Zoning 2023 (DeKalb County GIS Department)

`government.usgis_dekalb_county_top2.get` · `GET /services/Doraville_Zoning_Map_2022/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Doraville Zoning 2023, published by DeKalb County GIS Department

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
  "action": "government.usgis_dekalb_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Daily Incidents WFL1 (DeKalb County GIS Department)

`government.usgis_dekalb_county_top3.get` · `GET /services/Daily_Incidents_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

A map used in the Daily Activity Dashboard to display crime.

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
  "action": "government.usgis_dekalb_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DeKalb County GIS Department

`government.usgis_dekalb_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DoravilleBoundary01122021"` |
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
  "action": "government.usgis_dekalb_county_rows.get",
  "inputs": {
    "service": "DoravilleBoundary01122021",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.


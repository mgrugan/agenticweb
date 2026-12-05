# Onslow County GIS Department

Public records and map data published by Onslow County GIS Department in the United States: Public View Residential Project Tracker, Commercial Public.

- **Category:** government
- **Website:** https://services7.arcgis.com/RLKshC6KfXm2kCVy/arcgis/rest/services
- **API:** https://services7.arcgis.com/RLKshC6KfXm2kCVy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Onslow County GIS Department

`government.usgis_onslow_county_services.list` · `GET /services` · passed 3/3 live tests, ~326 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_onslow_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public View Residential Project Tracker (Onslow County GIS Department)

`government.usgis_onslow_county_top1.get` · `GET /services/Public_View_Residential_Project_Tracker/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Project Tracker Residential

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
  "action": "government.usgis_onslow_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Commercial Public (Onslow County GIS Department)

`government.usgis_onslow_county_top2.get` · `GET /services/Commercial_Public/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

This dataset was developed to support the general public in locating commercial development projects for their area of interest in Onslow County, NC.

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
  "action": "government.usgis_onslow_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Onslow County GIS Department

`government.usgis_onslow_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_View_Residential_Project_Tracker"` |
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
  "action": "government.usgis_onslow_county_rows.get",
  "inputs": {
    "service": "Public_View_Residential_Project_Tracker",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.


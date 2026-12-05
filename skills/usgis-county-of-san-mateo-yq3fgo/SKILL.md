# County of San Mateo

Public records and map data published by County of San Mateo in the United States: Boundaries, Tsunami Hazard Area, SLRMapService.

- **Category:** government
- **Website:** https://services.arcgis.com/yq3FgOI44hYHAFVZ/arcgis/rest/services
- **API:** https://services.arcgis.com/yq3FgOI44hYHAFVZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of San Mateo

`government.usgis_county_of_san_services.list` · `GET /services` · passed 3/3 live tests, ~1760 ms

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

### Boundaries (County of San Mateo)

`government.usgis_county_of_san_top1.get` · `GET /services/Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

San Mateo County Boundaries: County, City, Census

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

### Tsunami Hazard Area (County of San Mateo)

`government.usgis_county_of_san_top2.get` · `GET /services/Tsunami_Hazard_Area_Extended_3/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

Purpose: This Tsunami Hazard Area is prepared to assist cities and counties in identifying their exposure to tsunami hazards. It is intended for local jurisdictional, coastal evacuation planning uses only. This map and these data, and the information presented herein, are not legal documents and do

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

### SLRMapService (County of San Mateo)

`government.usgis_county_of_san_top3.get` · `GET /services/SLRMapService/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

San Mateo County SLR Project Data. This service will be used in map applications. Last updated: 01/25/2017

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

### Get rows from any data layer published by County of San Mateo

`government.usgis_county_of_san_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Boundaries"` |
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
    "service": "Boundaries",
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


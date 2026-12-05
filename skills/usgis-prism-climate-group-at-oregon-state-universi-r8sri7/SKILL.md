# PRISM Climate Group at Oregon State University

Public records and map data published by PRISM Climate Group at Oregon State University in the United States: Altar Valley Fire Perimeters, AVCA stream density (hexagons), Precipitation.

- **Category:** government
- **Website:** https://services6.arcgis.com/r8sri7egU6P44VfN/arcgis/rest/services
- **API:** https://services6.arcgis.com/r8sri7egU6P44VfN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PRISM Climate Group at Oregon State U…

`government.usgis_prism_climate_services.list` · `GET /services` · passed 3/3 live tests, ~206 ms

List the map data services published by PRISM Climate Group at Oregon State University

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_prism_climate_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Altar Valley Fire Perimeters (PRISM Climate Group at Oregon State University)

`government.usgis_prism_climate_top1.get` · `GET /services/Arizona_Fire_Perimeters/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

This is a dataset that attempts to capture fire data and perimeters for the Altar Valley from 1984 through the current year.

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
  "action": "government.usgis_prism_climate_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AVCA stream density (hexagons) (PRISM Climate Group at Oregon State University)

`government.usgis_prism_climate_top2.get` · `GET /services/AVCA_Stream_Density/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

The purpose of this dataset is to create a stream density layer at the same layer throughout the Altar Valley Conservation Alliance AOI.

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
  "action": "government.usgis_prism_climate_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precipitation (PRISM Climate Group at Oregon State University)

`government.usgis_prism_climate_top3.get` · `GET /services/Precipitation/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Precipitation iso-lines in inches of rainfall per year based on the PRISM dataset from OSU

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
  "action": "government.usgis_prism_climate_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PRISM Climate Group at Oregon State…

`government.usgis_prism_climate_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by PRISM Climate Group at Oregon State University

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Arizona_Fire_Perimeters"` |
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
  "action": "government.usgis_prism_climate_rows.get",
  "inputs": {
    "service": "Arizona_Fire_Perimeters",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.


# California government open data

Public records and map data published by California government open data in the United States: Enviro sec, Violent Crime in Los Angeles WFL1, SWTWC Top 25 Layer.

- **Category:** government
- **Website:** https://services3.arcgis.com/vq5vGR4r1YX7ueLg/arcgis/rest/services
- **API:** https://services3.arcgis.com/vq5vGR4r1YX7ueLg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Enviro sec (California government open data)

`government.usgis_california_gov_top1.get` · `GET /services/Enviro_sec/FeatureServer/0/query` · passed 3/3 live tests, ~461 ms

Communities disadvantaged by exposure to environmental pollution and how those patterns may be connected with freight and trucking systems within the Long Beach area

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
  "action": "government.usgis_california_gov_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Violent Crime in Los Angeles WFL1 (California government open data)

`government.usgis_california_gov_top2.get` · `GET /services/Violent_Crime_in_Los_Angeles_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Comparing violent crime and arrests in Los Angeles from 2020 to 2024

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
  "action": "government.usgis_california_gov_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California government open data

`government.usgis_california_gov_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Enviro_sec"` |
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
  "action": "government.usgis_california_gov_rows.get",
  "inputs": {
    "service": "Enviro_sec",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes
- `/services/SWTWC_Top_25/FeatureServer/0/query`: failed live test: site returned an error


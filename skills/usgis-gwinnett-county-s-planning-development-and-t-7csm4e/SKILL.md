# Gwinnett County's Planning & Development and TSW Design.

Public records and map data published by Gwinnett County's Planning & Development and TSW Design. in the United States: Kindness, 1992 2019 Imagery ATL Area Change Analysis WFL1, Campus Sustainability at GSU.

- **Category:** government
- **Website:** https://services1.arcgis.com/7Csm4eKNP8xsiEc1/arcgis/rest/services
- **API:** https://services1.arcgis.com/7Csm4eKNP8xsiEc1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Gwinnett County's Planning & Developm…

`government.usgis_gwinnett_count_services.list` · `GET /services` · passed 3/3 live tests, ~1087 ms

List the map data services published by Gwinnett County's Planning & Development and TSW Design.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gwinnett_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Kindness (Gwinnett County's Planning & Development and TSW Design.)

`government.usgis_gwinnett_count_top1.get` · `GET /services/Kindness/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

The People Loving People Mapping Project allows people around the world to share their stories of kindness, big or small, given or receieved.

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
  "action": "government.usgis_gwinnett_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 1992 2019 Imagery ATL Area Change Analysis WFL1 (Gwinnett County's Planning &…

`government.usgis_gwinnett_count_top2.get` · `GET /services/1992_2019_Imagery_ATL_Area_Change_Analysis_WFL1/FeatureServer/54/query` · passed 3/3 live tests, ~135 ms

Change analysis for 92 and 19 image years of June foliage via USGS.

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
  "action": "government.usgis_gwinnett_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Campus Sustainability at GSU (Gwinnett County's Planning & Development and TS…

`government.usgis_gwinnett_count_top3.get` · `GET /services/Campus_Sustainability_at_GSU/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

Georgia State University's Campus Sustainability Map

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
  "action": "government.usgis_gwinnett_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Gwinnett County's Planning & Develo…

`government.usgis_gwinnett_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~844 ms

Get rows from any data layer published by Gwinnett County's Planning & Development and TSW Design.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Kindness"` |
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
  "action": "government.usgis_gwinnett_count_rows.get",
  "inputs": {
    "service": "Kindness",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.


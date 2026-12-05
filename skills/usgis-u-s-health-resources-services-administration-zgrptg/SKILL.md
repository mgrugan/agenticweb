# U.S. Health Resources & Services Administration

Public records and map data published by U.S. Health Resources & Services Administration in the United States: Regulation Data for the State of the World's Midwifery Report, UniCountriesReached, Santa Barbara Co Evacuation Zones 12132017.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZGrptGlLV2IILABw/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZGrptGlLV2IILABw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Regulation Data for the State of the World's Midwifery Report (U.S. Health Re…

`government.usgis_u_s_health_res_top1.get` · `GET /services/ICM_SoWMY_Leadership_Regulation/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Data collected on the state of midwifery regulation around the world for the 2021 State of the World's Midwifery Report.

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
  "action": "government.usgis_u_s_health_res_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UniCountriesReached (U.S. Health Resources & Services Administration)

`government.usgis_u_s_health_res_top2.get` · `GET /services/UniCountriesReached/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Vaseline Individuals reached by country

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
  "action": "government.usgis_u_s_health_res_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Santa Barbara Co Evacuation Zones 12132017 (U.S. Health Resources & Services …

`government.usgis_u_s_health_res_top3.get` · `GET /services/Santa_Barbara_Co_Evacuation_Zones_12132017/FeatureServer/1/query` · passed 3/3 live tests, ~105 ms

SB County Evac Zones as of 12132017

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
  "action": "government.usgis_u_s_health_res_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Health Resources & Services Ad…

`government.usgis_u_s_health_res_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

Get rows from any data layer published by U.S. Health Resources & Services Administration

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ICM_SoWMY_Leadership_Regulation"` |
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
  "action": "government.usgis_u_s_health_res_rows.get",
  "inputs": {
    "service": "ICM_SoWMY_Leadership_Regulation",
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

## Not used

- `/services`: failed live test: unstable response shape


# North Dakota Geological Survey

Public records and map data published by North Dakota Geological Survey in the United States: City of Hibbing Park Assessment 2023 06 HFS, NDDOT Northern Red River Flood Study Basedata HFS, SWWD District Story Map Admin HFS.

- **Category:** government
- **Website:** https://services.arcgis.com/BMYXNRlO25bzjZOb/arcgis/rest/services
- **API:** https://services.arcgis.com/BMYXNRlO25bzjZOb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Dakota Geological Survey

`government.usgis_north_dakota_g_services.list` · `GET /services` · passed 3/3 live tests, ~388 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_dakota_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Hibbing Park Assessment 2023 06 HFS (North Dakota Geological Survey)

`government.usgis_north_dakota_g_top1.get` · `GET /services/City_of_Hibbing_Park_Assessment_2023_06_HFS/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

City_of_Hibbing_Park_Assessment_2023_06_HFS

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
  "action": "government.usgis_north_dakota_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NDDOT Northern Red River Flood Study Basedata HFS (North Dakota Geological Su…

`government.usgis_north_dakota_g_top2.get` · `GET /services/NDDOT_Northern_Red_River_Flood_Study_Basedata_HFS/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Partial list of basedata layers utilized in the Northern Red River Flood Study, published Aug 2024. Remaining basedata layers in web map were pulled from existing AGOL services hosted by other organizations. Republished Dec 2024 to included revised corridors.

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
  "action": "government.usgis_north_dakota_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SWWD District Story Map Admin HFS (North Dakota Geological Survey)

`government.usgis_north_dakota_g_top3.get` · `GET /services/SWWD_District_Story_Map_Admin_HFS/FeatureServer/10/query` · passed 3/3 live tests, ~132 ms

Administrative layer used in the SWWD story map, Fall 2023. Includes municipalities, washington co, and SWWD legal boundary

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
  "action": "government.usgis_north_dakota_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Dakota Geological Survey

`government.usgis_north_dakota_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Hibbing_Park_Assessment_2023_06_HFS"` |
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
  "action": "government.usgis_north_dakota_g_rows.get",
  "inputs": {
    "service": "City_of_Hibbing_Park_Assessment_2023_06_HFS",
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


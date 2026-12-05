# TN Dept. of Safety and Homeland Security

Public records and map data published by TN Dept. of Safety and Homeland Security in the United States: Deer Crashes 2017 to 2020 WFL1, Driver Services Centers WFL1.

- **Category:** government
- **Website:** https://services8.arcgis.com/LXsQ6ODUaTWmnnpV/arcgis/rest/services
- **API:** https://services8.arcgis.com/LXsQ6ODUaTWmnnpV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by TN Dept. of Safety and Homeland Security

`government.usgis_tn_dept_of_saf_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tn_dept_of_saf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Deer Crashes 2017 to 2020 WFL1 (TN Dept. of Safety and Homeland Security)

`government.usgis_tn_dept_of_saf_top1.get` · `GET /services/Deer_Crashes_2017_to_2020_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

This map contains the location of all reported deer crashes between January 1, 2017 and September 30, 2020. A statistical algorithm is used to determine the likelihood of future deer crash areas.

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
  "action": "government.usgis_tn_dept_of_saf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Driver Services Centers WFL1 (TN Dept. of Safety and Homeland Security)

`government.usgis_tn_dept_of_saf_top2.get` · `GET /services/Driver_Service_Centers_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~654 ms

Locations of Tennessee's various types of Driver Service Centers as of June 2020.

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
  "action": "government.usgis_tn_dept_of_saf_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by TN Dept. of Safety and Homeland Sec…

`government.usgis_tn_dept_of_saf_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~376 ms

Get rows from any data layer published by TN Dept. of Safety and Homeland Security

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Deer_Crashes_2017_to_2020_WFL1"` |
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
  "action": "government.usgis_tn_dept_of_saf_rows.get",
  "inputs": {
    "service": "Deer_Crashes_2017_to_2020_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


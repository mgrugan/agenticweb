# U.S. Fish & Wildlife Service

Public records and map data published by U.S. Fish & Wildlife Service in the United States: CBED Map WFL1, CBED MEXICO Places, New Mexico Counties 2023.

- **Category:** government
- **Website:** https://services1.arcgis.com/CDe8d2aaeFz4FBy6/arcgis/rest/services
- **API:** https://services1.arcgis.com/CDe8d2aaeFz4FBy6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish & Wildlife Service

`government.usgis_u_s_fish_wildl_services.list` · `GET /services` · passed 3/3 live tests, ~1193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_wildl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CBED MEXICO Places (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top2.get` · `GET /services/CBED_MEXICO_Places/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

CBED MEXICO Places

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
  "action": "government.usgis_u_s_fish_wildl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Mexico Counties 2023 (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top3.get` · `GET /services/tlgdb_2023_NM_County/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

County level divisions for New Mexico as defined by the US Census November 11, 2023. The data are projected using NAD 1983 UTM Zone 13N.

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
  "action": "government.usgis_u_s_fish_wildl_top3.get",
  "inputs": {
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

- `/services/CBED_Map_WFL1/FeatureServer/1/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


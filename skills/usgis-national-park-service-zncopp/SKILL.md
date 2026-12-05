# National Park Service

Public records and map data published by National Park Service in the United States: Administrative Boundaries of National Park System Units gdb, Militarized Connect WFL1, EGS Militarized Points 2 WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/ZncoPpp4shVCg1II/arcgis/rest/services
- **API:** https://services6.arcgis.com/ZncoPpp4shVCg1II/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~764 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_park_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Militarized Connect WFL1 (National Park Service)

`government.usgis_national_park_top2.get` · `GET /services/Militarized_Connect_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Militarized Connect WFL1, published by National Park Service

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
  "action": "government.usgis_national_park_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EGS Militarized Points 2 WFL1 (National Park Service)

`government.usgis_national_park_top3.get` · `GET /services/EGS_Militarized_Points_2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

EGS Militarized Points 2 WFL1, published by National Park Service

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
  "action": "government.usgis_national_park_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Administrative_Boundaries_of_National_Park_System_Units_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


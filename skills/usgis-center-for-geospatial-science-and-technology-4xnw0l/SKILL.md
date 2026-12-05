# Center for Geospatial Science and Technology at CSUN

Public records and map data published by Center for Geospatial Science and Technology at CSUN in the United States: COVID LACounty, COVID BASE, Priority 1 WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/4XnW0LugjJEsZM3v/arcgis/rest/services
- **API:** https://services6.arcgis.com/4XnW0LugjJEsZM3v/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Center for Geospatial Science and Tec…

`government.usgis_center_for_geo_services.list` · `GET /services` · passed 3/3 live tests, ~1061 ms

List the map data services published by Center for Geospatial Science and Technology at CSUN

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_center_for_geo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID BASE (Center for Geospatial Science and Technology at CSUN)

`government.usgis_center_for_geo_top2.get` · `GET /services/COVID_BASE/FeatureServer/1/query` · passed 3/3 live tests, ~85 ms

COVID-19 LA County Cases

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
  "action": "government.usgis_center_for_geo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Priority 1 WFL1 (Center for Geospatial Science and Technology at CSUN)

`government.usgis_center_for_geo_top3.get` · `GET /services/Priority_1_WFL1/FeatureServer/163/query` · passed 3/3 live tests, ~92 ms

SBNF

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
  "action": "government.usgis_center_for_geo_top3.get",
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

- `/services/COVID_LACounty/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


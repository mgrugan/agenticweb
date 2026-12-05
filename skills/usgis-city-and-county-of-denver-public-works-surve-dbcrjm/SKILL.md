# City and County of Denver - Public Works/Survey

Public records and map data published by City and County of Denver - Public Works/Survey in the United States: Calvin Ecosystem Preserve and Native Gardens WFL1, Map for Web Map WFL1, Mapping Church Parcels in Grand Rapids Web Map WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/DBcRJmfPI2l07jMS/arcgis/rest/services
- **API:** https://services2.arcgis.com/DBcRJmfPI2l07jMS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City and County of Denver - Public Wo…

`government.usgis_city_and_count_services.list` · `GET /services` · passed 3/3 live tests, ~3166 ms

List the map data services published by City and County of Denver - Public Works/Survey

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_and_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Calvin Ecosystem Preserve and Native Gardens WFL1 (City and County of Denver …

`government.usgis_city_and_count_top1.get` · `GET /services/Calvin_Ecosystem_Preserve_and_Native_Gardens_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

This map shows the location of each distinct natural community present at Calvin Ecosystem Preserve and Native Gardens.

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
  "action": "government.usgis_city_and_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Map for Web Map WFL1 (City and County of Denver - Public Works/Survey)

`government.usgis_city_and_count_top2.get` · `GET /services/Map_for_Web_Map_WFL1/FeatureServer/36/query` · passed 3/3 live tests, ~155 ms

Affordable Housing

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
  "action": "government.usgis_city_and_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mapping Church Parcels in Grand Rapids Web Map WFL1 (City and County of Denve…

`government.usgis_city_and_count_top3.get` · `GET /services/Mapping_Church_Parcels_in_Grand_Rapids_Web_Map_WFL1/FeatureServer/36/query` · passed 3/3 live tests, ~121 ms

Analyzing church-owned parcels in Grand Rapids for potential development of new affordable housing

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
  "action": "government.usgis_city_and_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City and County of Denver - Public …

`government.usgis_city_and_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

Get rows from any data layer published by City and County of Denver - Public Works/Survey

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Calvin_Ecosystem_Preserve_and_Native_Gardens_WFL1"` |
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
  "action": "government.usgis_city_and_count_rows.get",
  "inputs": {
    "service": "Calvin_Ecosystem_Preserve_and_Native_Gardens_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.


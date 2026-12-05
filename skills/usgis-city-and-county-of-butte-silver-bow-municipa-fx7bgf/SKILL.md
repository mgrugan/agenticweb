# City and County of Butte-Silver Bow Municipal Government

Public records and map data published by City and County of Butte-Silver Bow Municipal Government in the United States: Water Infrastructure, Sanitation Storm Water Mains, Economic Districts.

- **Category:** government
- **Website:** https://services.arcgis.com/fx7Bgf8S8sf5BcNs/arcgis/rest/services
- **API:** https://services.arcgis.com/fx7Bgf8S8sf5BcNs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City and County of Butte-Silver Bow M…

`government.usgis_city_and_count_services.list` · `GET /services` · passed 3/3 live tests, ~569 ms

List the map data services published by City and County of Butte-Silver Bow Municipal Government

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

### Water Infrastructure (City and County of Butte-Silver Bow Municipal Government)

`government.usgis_city_and_count_top1.get` · `GET /services/Infrastructure/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

Water Infrastructure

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

### Economic Districts (City and County of Butte-Silver Bow Municipal Government)

`government.usgis_city_and_count_top3.get` · `GET /services/Economic_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Butte-Silver Bow in Economic Districts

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

### Get rows from any data layer published by City and County of Butte-Silver Bow…

`government.usgis_city_and_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~105 ms

Get rows from any data layer published by City and County of Butte-Silver Bow Municipal Government

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Infrastructure"` |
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
    "service": "Infrastructure",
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

## Not used

- `/services/San_Swr_Main/FeatureServer/0/query`: failed live test: site returned an error


# City of Richardson

Public records and map data published by City of Richardson in the United States: CityLimits, SherrillParkGolfCourse Course1, SherrillParkGolfCourse Course2.

- **Category:** government
- **Website:** https://services2.arcgis.com/5aVZxf6eblRfH5Yb/arcgis/rest/services
- **API:** https://services2.arcgis.com/5aVZxf6eblRfH5Yb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Richardson

`government.usgis_city_of_richar_services.list` · `GET /services` · passed 3/3 live tests, ~567 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_richar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimits (City of Richardson)

`government.usgis_city_of_richar_top1.get` · `GET /services/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

City of Richardson City Limits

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
  "action": "government.usgis_city_of_richar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SherrillParkGolfCourse Course1 (City of Richardson)

`government.usgis_city_of_richar_top2.get` · `GET /services/SherrillParkGolfCourse_Course1/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

Web map of Sherrill Park Golf Course, Course 1.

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
  "action": "government.usgis_city_of_richar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SherrillParkGolfCourse Course2 (City of Richardson)

`government.usgis_city_of_richar_top3.get` · `GET /services/SherrillParkGolfCourse_Course2/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

Web map of Sherrill Park Golf Course, Course 2.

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
  "action": "government.usgis_city_of_richar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Richardson

`government.usgis_city_of_richar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimits"` |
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
  "action": "government.usgis_city_of_richar_rows.get",
  "inputs": {
    "service": "CityLimits",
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


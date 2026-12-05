# Legislative Technology Services Bureau [United States Census Bureau]

Public records and map data published by Legislative Technology Services Bureau [United States Census Bureau] in the United States: CampusReady, BestPlaceToWorkCurrent, CampusSafetyLayer.

- **Category:** government
- **Website:** https://services1.arcgis.com/O7h3OCRVxKceyg19/arcgis/rest/services
- **API:** https://services1.arcgis.com/O7h3OCRVxKceyg19/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Legislative Technology Services Burea…

`government.usgis_legislative_te_services.list` · `GET /services` · passed 3/3 live tests, ~3662 ms

List the map data services published by Legislative Technology Services Bureau [United States Census Bureau]

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_legislative_te_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CampusReady (Legislative Technology Services Bureau [United States Census Bur…

`government.usgis_legislative_te_top1.get` · `GET /services/CampusReady/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

University of Wisconsin Milwaukee Campus Map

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
  "action": "government.usgis_legislative_te_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BestPlaceToWorkCurrent (Legislative Technology Services Bureau [United States…

`government.usgis_legislative_te_top2.get` · `GET /services/BestPlaceToWorkLayer/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Merged data layer that lists UWM Inclusive Restroom, Inclusive Shower, and Lactation Room locations.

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
  "action": "government.usgis_legislative_te_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CampusSafetyLayer (Legislative Technology Services Bureau [United States Cens…

`government.usgis_legislative_te_top3.get` · `GET /services/CampusSafetyLayer/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Campus Safety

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
  "action": "government.usgis_legislative_te_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Legislative Technology Services Bur…

`government.usgis_legislative_te_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

Get rows from any data layer published by Legislative Technology Services Bureau [United States Census Bureau]

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CampusReady"` |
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
  "action": "government.usgis_legislative_te_rows.get",
  "inputs": {
    "service": "CampusReady",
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


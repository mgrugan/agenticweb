# Environmental Protection Agency

Public records and map data published by Environmental Protection Agency in the United States: AirNow – AQI Contours (Latest hour, PM2.5 only), US EPA, OAR, OAQPS, EPA American Indian Reservations (AIR), Virginia Federally Recognized Tribes.

- **Category:** government
- **Website:** https://services.arcgis.com/cJ9YHowT8TU7DUyn/arcgis/rest/services
- **API:** https://services.arcgis.com/cJ9YHowT8TU7DUyn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Environmental Protection Agency

`government.usgis_environmental_services.list` · `GET /services` · passed 3/3 live tests, ~5692 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_environmental_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AirNow – AQI Contours (Latest hour, PM2.5 only), US EPA, OAR, OAQPS (Environm…

`government.usgis_environmental_top1.get` · `GET /services/AirNowLatestContoursPM25/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

This feature layer is updated hourly and reflects the latest AirNow AQI contours for the most recent hour available. The interpolated surfaces are for Particulate Matter 2.5 (PM2.5) and currently for the US only.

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
  "action": "government.usgis_environmental_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EPA American Indian Reservations (AIR) (Environmental Protection Agency)

`government.usgis_environmental_top2.get` · `GET /services/American_Indian_Reservations__DOC___EPA_2023_/FeatureServer/1/query` · passed 3/3 live tests, ~37 ms

This EPA content item is a part of the Agency's Tribal Boundary Service and depicts American Indian Reservation boundaries provided by the U.S. Census Bureau, Department of Commerce.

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
  "action": "government.usgis_environmental_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Virginia Federally Recognized Tribes (Environmental Protection Agency)

`government.usgis_environmental_top3.get` · `GET /services/Virginia_Federally_Recognized_Tribes__DOC___EPA_2023_/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

This EPA content item is a part of the Agency's Tribal Boundary Service and depicts locations for areas associated with federally recognized tribal entities in Virginia that do yet have boundaries in the Census American Indian, Alaska Native, Native Hawaii (AIANNH) feature class.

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
  "action": "government.usgis_environmental_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Environmental Protection Agency

`government.usgis_environmental_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AirNowLatestContoursPM25"` |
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
  "action": "government.usgis_environmental_rows.get",
  "inputs": {
    "service": "AirNowLatestContoursPM25",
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


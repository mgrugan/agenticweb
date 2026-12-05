# city of new westminster

Public records and map data published by city of new westminster in the United States: Cityworks SewerWater3, Water Network Feature Layer, SewerWaterNetwork V2 FS-Classic.

- **Category:** government
- **Website:** https://services3.arcgis.com/A7O8YnTNtzRPIn7T/arcgis/rest/services
- **API:** https://services3.arcgis.com/A7O8YnTNtzRPIn7T/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by city of new westminster

`government.usgis_city_of_new_we_services.list` · `GET /services` · passed 3/3 live tests, ~255 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_new_we_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cityworks SewerWater3 (city of new westminster)

`government.usgis_city_of_new_we_top1.get` · `GET /services/Cityworks_SewerWater3/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Sewer Water layers. Created on 2024 Nov 28.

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
  "action": "government.usgis_city_of_new_we_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Network Feature Layer (city of new westminster)

`government.usgis_city_of_new_we_top2.get` · `GET /services/Cityworks_WaterMapAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

CityWorks Water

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
  "action": "government.usgis_city_of_new_we_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SewerWaterNetwork V2 FS-Classic (city of new westminster)

`government.usgis_city_of_new_we_top3.get` · `GET /services/20231206/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Live Cityworks Site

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
  "action": "government.usgis_city_of_new_we_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by city of new westminster

`government.usgis_city_of_new_we_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cityworks_SewerWater3"` |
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
  "action": "government.usgis_city_of_new_we_rows.get",
  "inputs": {
    "service": "Cityworks_SewerWater3",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


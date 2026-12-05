# Parker GIS

Public records and map data published by Parker GIS in the United States: Public Works Locates Map, 2026 Roadwork to Web Service, 2024 Roadwork to Web Service.

- **Category:** government
- **Website:** https://services6.arcgis.com/gJ4Ua6egqE4IMu3C/arcgis/rest/services
- **API:** https://services6.arcgis.com/gJ4Ua6egqE4IMu3C/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Parker GIS

`government.usgis_parker_gis_gj4_services.list` · `GET /services` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_parker_gis_gj4_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Works Locates Map (Parker GIS)

`government.usgis_parker_gis_gj4_top1.get` · `GET /services/Public_Works_Locates_Map/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Public Works Locates Map, published by Parker GIS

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
  "action": "government.usgis_parker_gis_gj4_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2026 Roadwork to Web Service (Parker GIS)

`government.usgis_parker_gis_gj4_top2.get` · `GET /services/2025_Roadwork_to_Web_Service/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

2026 Town of Parker Roadway Projects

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
  "action": "government.usgis_parker_gis_gj4_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Parker GIS

`government.usgis_parker_gis_gj4_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Works_Locates_Map"` |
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
  "action": "government.usgis_parker_gis_gj4_rows.get",
  "inputs": {
    "service": "Public_Works_Locates_Map",
    "layer": 0,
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

- `/services/2024_Roadwork_to_Web_Service/FeatureServer/0/query`: failed live test: site returned an error


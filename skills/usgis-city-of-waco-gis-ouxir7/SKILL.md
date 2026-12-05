# City of Waco GIS

Public records and map data published by City of Waco GIS in the United States: Utilities Field Map, Addresses, CCMReports view.

- **Category:** government
- **Website:** https://services2.arcgis.com/oUXiR7ziAPAzGw6X/arcgis/rest/services
- **API:** https://services2.arcgis.com/oUXiR7ziAPAzGw6X/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Waco GIS

`government.usgis_city_of_waco_g_services.list` · `GET /services` · passed 3/3 live tests, ~1658 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_waco_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities Field Map (City of Waco GIS)

`government.usgis_city_of_waco_g_top1.get` · `GET /services/Utilities_Field_Map/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

City of Waco Utilities Map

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
  "action": "government.usgis_city_of_waco_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (City of Waco GIS)

`government.usgis_city_of_waco_g_top2.get` · `GET /services/Addresses/FeatureServer/18/query` · passed 3/3 live tests, ~642 ms

Addresses, published by City of Waco GIS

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
  "action": "government.usgis_city_of_waco_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Waco GIS

`government.usgis_city_of_waco_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utilities_Field_Map"` |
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
  "action": "government.usgis_city_of_waco_g_rows.get",
  "inputs": {
    "service": "Utilities_Field_Map",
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

## Not used

- `/services/CCMReports_view/FeatureServer/14/query`: failed live test: site returned an error


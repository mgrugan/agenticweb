# City of Midland

Public records and map data published by City of Midland in the United States: WaterSewer AGOLUpdates, CrimeHotSpot, City Limit (public view).

- **Category:** government
- **Website:** https://services.arcgis.com/0H6bQdxd9223gQB5/arcgis/rest/services
- **API:** https://services.arcgis.com/0H6bQdxd9223gQB5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Midland

`government.usgis_city_of_midlan_services.list` · `GET /services` · passed 3/3 live tests, ~663 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_midlan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WaterSewer AGOLUpdates (City of Midland)

`government.usgis_city_of_midlan_top1.get` · `GET /services/Map/FeatureServer/1/query` · passed 3/3 live tests, ~173 ms

WaterSewer AGOLUpdates, published by City of Midland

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
  "action": "government.usgis_city_of_midlan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CrimeHotSpot (City of Midland)

`government.usgis_city_of_midlan_top2.get` · `GET /services/CrimeHotSpot/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

CrimeHotSpot, published by City of Midland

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
  "action": "government.usgis_city_of_midlan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limit (public view) (City of Midland)

`government.usgis_city_of_midlan_top3.get` · `GET /services/City_Limit1/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

City limits defines the official municipal boundary of the city for use in governance, planning, service delivery, and spatial analysis.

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
  "action": "government.usgis_city_of_midlan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Midland

`government.usgis_city_of_midlan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Map"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_midlan_rows.get",
  "inputs": {
    "service": "Map",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.


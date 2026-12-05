# City of Sandy Springs GIS

Public records and map data published by City of Sandy Springs GIS in the United States: Hydrants SpringInspection ViewLayer, Fulton City Limits, Sandy Springs Fire Stations.

- **Category:** government
- **Website:** https://services5.arcgis.com/buITjRsK0rZsAXbQ/arcgis/rest/services
- **API:** https://services5.arcgis.com/buITjRsK0rZsAXbQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Sandy Springs GIS

`government.usgis_city_of_sandy_services.list` · `GET /services` · passed 3/3 live tests, ~565 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_sandy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hydrants SpringInspection ViewLayer (City of Sandy Springs GIS)

`government.usgis_city_of_sandy_top1.get` · `GET /services/Hydrants_SpringInspection_ViewLayer/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

View layer of the hydrant layer for annual Inspections.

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
  "action": "government.usgis_city_of_sandy_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fulton City Limits (City of Sandy Springs GIS)

`government.usgis_city_of_sandy_top2.get` · `GET /services/Fulton_City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

City boundaries for incorporated areas in Fulton County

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
  "action": "government.usgis_city_of_sandy_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sandy Springs Fire Stations (City of Sandy Springs GIS)

`government.usgis_city_of_sandy_top3.get` · `GET /services/Fire_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Point locations and reference details for fire stations within and around the Sandy Springs area.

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
  "action": "government.usgis_city_of_sandy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Sandy Springs GIS

`government.usgis_city_of_sandy_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hydrants_SpringInspection_ViewLayer"` |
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
  "action": "government.usgis_city_of_sandy_rows.get",
  "inputs": {
    "service": "Hydrants_SpringInspection_ViewLayer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.


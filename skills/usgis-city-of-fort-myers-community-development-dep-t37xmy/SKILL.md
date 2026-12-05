# City of Fort Myers Community Development Department GIS

Public records and map data published by City of Fort Myers Community Development Department GIS in the United States: Fort Myers - City Boundary, Fort Myers - Road Closures, Fort Myers - G.O. Bond Parks.

- **Category:** government
- **Website:** https://services1.arcgis.com/T37xMyv8DRNzouiI/arcgis/rest/services
- **API:** https://services1.arcgis.com/T37xMyv8DRNzouiI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fort Myers Community Developm…

`government.usgis_city_of_fort_m_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

List the map data services published by City of Fort Myers Community Development Department GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fort_m_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fort Myers - City Boundary (City of Fort Myers Community Development Departme…

`government.usgis_city_of_fort_m_top1.get` · `GET /services/Fort_Myers_City_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

Defines the polygonal city boundary of Fort Myers, Florida.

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
  "action": "government.usgis_city_of_fort_m_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fort Myers - Road Closures (City of Fort Myers Community Development Departme…

`government.usgis_city_of_fort_m_top2.get` · `GET /services/RoadClosures_public_8486b3f9fa3a4b79acc8a0b4c316b0fa/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Public roadway information for the City of Fort Myers showing blocks, closures, and detour routes for current, planned, and historical incidents.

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
  "action": "government.usgis_city_of_fort_m_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fort Myers - G.O. Bond Parks (City of Fort Myers Community Development Depart…

`government.usgis_city_of_fort_m_top3.get` · `GET /services/InfrastructureProjects_capitalimprovementplan_f3e21da5a5b34614b942fa490aa2ebab/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Parks projects included in the G.O. Bond referendum (2024-46).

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
  "action": "government.usgis_city_of_fort_m_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fort Myers Community Develo…

`government.usgis_city_of_fort_m_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~83 ms

Get rows from any data layer published by City of Fort Myers Community Development Department GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fort_Myers_City_Boundary"` |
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
  "action": "government.usgis_city_of_fort_m_rows.get",
  "inputs": {
    "service": "Fort_Myers_City_Boundary",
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


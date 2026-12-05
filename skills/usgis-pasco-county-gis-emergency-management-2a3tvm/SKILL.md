# Pasco County GIS & Emergency Management

Public records and map data published by Pasco County GIS & Emergency Management in the United States: PascoEvacRoutes, EvacuationZones, PascoShelters.

- **Category:** government
- **Website:** https://services9.arcgis.com/2A3tVMRrWJDhCctP/arcgis/rest/services
- **API:** https://services9.arcgis.com/2A3tVMRrWJDhCctP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pasco County GIS & Emergency Management

`government.usgis_pasco_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pasco_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PascoEvacRoutes (Pasco County GIS & Emergency Management)

`government.usgis_pasco_county_g_top1.get` · `GET /services/PascoEvacRoutes/FeatureServer/0/query` · passed 3/3 live tests, ~221 ms

Pasco County Evacuation Routes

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
  "action": "government.usgis_pasco_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PascoShelters (Pasco County GIS & Emergency Management)

`government.usgis_pasco_county_g_top3.get` · `GET /services/PascoShelters/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Pasco County Emergency Shelter Locations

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
  "action": "government.usgis_pasco_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pasco County GIS & Emergency Manage…

`government.usgis_pasco_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Pasco County GIS & Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PascoEvacRoutes"` |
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
  "action": "government.usgis_pasco_county_g_rows.get",
  "inputs": {
    "service": "PascoEvacRoutes",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/EvacuationZones/FeatureServer/0/query`: failed live test: site returned an error


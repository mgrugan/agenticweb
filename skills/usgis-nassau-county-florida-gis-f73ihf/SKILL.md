# Nassau County Florida GIS

Public records and map data published by Nassau County Florida GIS in the United States: Road Closures and Detours, Schools, Road Closures and Detours.

- **Category:** government
- **Website:** https://services5.arcgis.com/F73IhFZbCCYUexxB/arcgis/rest/services
- **API:** https://services5.arcgis.com/F73IhFZbCCYUexxB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nassau County Florida GIS

`government.usgis_nassau_county_services.list` · `GET /services` · passed 3/3 live tests, ~492 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nassau_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Closures and Detours (Nassau County Florida GIS)

`government.usgis_nassau_county_top1.get` · `GET /services/RoadClosures_public_96c9e3da584348db8b9079f09a47f486/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

A public feature service for Nassau County, Florida that shares road blocks, closures, detours, and related incident details for public awareness and traffic management.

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
  "action": "government.usgis_nassau_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools (Nassau County Florida GIS)

`government.usgis_nassau_county_top2.get` · `GET /services/Schools/FeatureServer/7/query` · passed 3/3 live tests, ~104 ms

Point features representing educational facilities within Nassau County. Please visit the Nassau County School District for more information. Description: This layer contains locations for public, private, and charter schools serving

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
  "action": "government.usgis_nassau_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Closures and Detours (Nassau County Florida GIS)

`government.usgis_nassau_county_top3.get` · `GET /services/RoadClosures_96c9e3da584348db8b9079f09a47f486/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

This feature service supports the management of roadway blocks, closures, and detour routes. It includes operational details such as timing, access restrictions, alternate routes, and incident status.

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
  "action": "government.usgis_nassau_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nassau County Florida GIS

`government.usgis_nassau_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadClosures_public_96c9e3da584348db8b9079f09a47f486"` |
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
  "action": "government.usgis_nassau_county_rows.get",
  "inputs": {
    "service": "RoadClosures_public_96c9e3da584348db8b9079f09a47f486",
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


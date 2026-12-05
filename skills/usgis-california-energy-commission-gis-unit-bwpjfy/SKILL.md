# California Energy Commission - GIS Unit

Public records and map data published by California Energy Commission - GIS Unit in the United States: California Electric Transmission Lines, California Power Plants, California Building Climate Zones.

- **Category:** government
- **Website:** https://services3.arcgis.com/bWPjFyq029ChCGur/arcgis/rest/services
- **API:** https://services3.arcgis.com/bWPjFyq029ChCGur/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Energy Commission - GIS Unit

`government.usgis_california_ene_services.list` · `GET /services` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_ene_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Electric Transmission Lines (California Energy Commission - GIS Unit)

`government.usgis_california_ene_top1.get` · `GET /services/Transmission_Line/FeatureServer/2/query` · passed 3/3 live tests, ~120 ms

The California Electric Transmission Lines dataset depicts electric transmission infrastructure throughout California. The dataset supports transmission planning, electric system analysis, infrastructure mapping, and the evaluation of geographic relationships between transmission facilities and othe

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
  "action": "government.usgis_california_ene_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Power Plants (California Energy Commission - GIS Unit)

`government.usgis_california_ene_top2.get` · `GET /services/Power_Plant/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

The California Power Plants dataset contains locations and characteristics of power plants throughout California, derived from the California Energy Commission's Quarterly Fuel and Energy Report (QFER) database. The dataset supports analysis, planning, reporting, emergency management, and public und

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
  "action": "government.usgis_california_ene_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Building Climate Zones (California Energy Commission - GIS Unit)

`government.usgis_california_ene_top3.get` · `GET /services/BuildingClimateZones_CEC_2015/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

"Building Climates Zones" or California Climate Zone Descriptions for New Buildings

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
  "action": "government.usgis_california_ene_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Energy Commission - GIS …

`government.usgis_california_ene_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~191 ms

Get rows from any data layer published by California Energy Commission - GIS Unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Transmission_Line"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_california_ene_rows.get",
  "inputs": {
    "service": "Transmission_Line",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


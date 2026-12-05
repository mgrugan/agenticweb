# Remington & Vernick Engineers Ocean County Planning Department

Public records and map data published by Remington & Vernick Engineers Ocean County Planning Department in the United States: Stormwater Pipes, Stormwater Structures.

- **Category:** government
- **Website:** https://services9.arcgis.com/FYaUP9MQ6B0FbNAY/arcgis/rest/services
- **API:** https://services9.arcgis.com/FYaUP9MQ6B0FbNAY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Remington & Vernick Engineers Ocean C…

`government.usgis_remington_vern_services.list` · `GET /services` · passed 3/3 live tests, ~129 ms

List the map data services published by Remington & Vernick Engineers Ocean County Planning Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_remington_vern_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stormwater Pipes (Remington & Vernick Engineers Ocean County Planning Departm…

`government.usgis_remington_vern_top1.get` · `GET /services/Stormwater_Pipes/FeatureServer/117/query` · passed 3/3 live tests, ~91 ms

This dataset is a cumulation of two datasets, one being from the Ocean County Planning Department, and the other is a cumulation of Surveys completed by Remington & Vernick Engineers. The dataset should be used to locate Stormwater Assets such as inlets, manholes, Headwalls, as well as their respect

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
  "action": "government.usgis_remington_vern_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater Structures (Remington & Vernick Engineers Ocean County Planning De…

`government.usgis_remington_vern_top2.get` · `GET /services/Stormwater_Structures/FeatureServer/3/query` · passed 3/3 live tests, ~88 ms

This dataset is a cumulation of two datasets, one being from the Ocean County Planning Department, and the other is a cumulation of Surveys completed by Remington & Vernick Engineers. The dataset should be used to locate Stormwater Assets such as inlets, manholes, Headwalls, as well as their respect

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
  "action": "government.usgis_remington_vern_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Remington & Vernick Engineers Ocean…

`government.usgis_remington_vern_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Remington & Vernick Engineers Ocean County Planning Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Stormwater_Pipes"` |
| `layer` | yes | integer | `117` |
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
  "action": "government.usgis_remington_vern_rows.get",
  "inputs": {
    "service": "Stormwater_Pipes",
    "layer": 117,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.


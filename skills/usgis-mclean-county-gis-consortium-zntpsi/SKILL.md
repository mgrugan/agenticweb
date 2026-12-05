# McLean County GIS Consortium

Public records and map data published by McLean County GIS Consortium in the United States: RoadClosures public, Speed Test Results, Voter Precincts 2023 WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/ZntpsilxOye7y1YF/arcgis/rest/services
- **API:** https://services3.arcgis.com/ZntpsilxOye7y1YF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by McLean County GIS Consortium

`government.usgis_mclean_county_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mclean_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures public (McLean County GIS Consortium)

`government.usgis_mclean_county_top1.get` · `GET /services/RoadClosures_public_7e10ca6b3d3a4e6fa88caf9918ade300/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

A public feature layer view used to share current, planned, and past road blocks, closures, and detour routes.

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
  "action": "government.usgis_mclean_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Speed Test Results (McLean County GIS Consortium)

`government.usgis_mclean_county_top2.get` · `GET /services/Speed_Test_Results/FeatureServer/2/query` · passed 3/3 live tests, ~89 ms

Internet Speed Test Results from the McLean County High Speed Internet Survey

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
  "action": "government.usgis_mclean_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voter Precincts 2023 WFL1 (McLean County GIS Consortium)

`government.usgis_mclean_county_top3.get` · `GET /services/Voter_Precincts_2023_WFL1/FeatureServer/25/query` · passed 3/3 live tests, ~85 ms

voter precincts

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
  "action": "government.usgis_mclean_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by McLean County GIS Consortium

`government.usgis_mclean_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadClosures_public_7e10ca6b3d3a4e6fa88caf9918ade300"` |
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
  "action": "government.usgis_mclean_county_rows.get",
  "inputs": {
    "service": "RoadClosures_public_7e10ca6b3d3a4e6fa88caf9918ade300",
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


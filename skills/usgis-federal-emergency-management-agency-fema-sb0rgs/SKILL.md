# Federal Emergency Management Agency (FEMA)

Public records and map data published by Federal Emergency Management Agency (FEMA) in the United States: Zoning Map Oct 2024 WFL1, FireStations, PoliceBeats.

- **Category:** government
- **Website:** https://services1.arcgis.com/Sb0rgSd67ecLKIvl/arcgis/rest/services
- **API:** https://services1.arcgis.com/Sb0rgSd67ecLKIvl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency (…

`government.usgis_federal_emerge_services.list` · `GET /services` · passed 3/3 live tests, ~239 ms

List the map data services published by Federal Emergency Management Agency (FEMA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_emerge_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Map Oct 2024 WFL1 (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top1.get` · `GET /services/Zoning_Map_Oct_2024_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

City of Longmont zoning map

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
  "action": "government.usgis_federal_emerge_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FireStations (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top2.get` · `GET /services/FireStations/FeatureServer/0/query` · passed 3/3 live tests, ~199 ms

Fire stations in Longmont Colorado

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
  "action": "government.usgis_federal_emerge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PoliceBeats (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top3.get` · `GET /services/PoliceBeats/FeatureServer/0/query` · passed 3/3 live tests, ~237 ms

Police beats for Longmont Colorado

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
  "action": "government.usgis_federal_emerge_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Emergency Management Agency…

`government.usgis_federal_emerge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~130 ms

Get rows from any data layer published by Federal Emergency Management Agency (FEMA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning_Map_Oct_2024_WFL1"` |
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
  "action": "government.usgis_federal_emerge_rows.get",
  "inputs": {
    "service": "Zoning_Map_Oct_2024_WFL1",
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


# Federal Emergency Management Agency (FEMA)

Public records and map data published by Federal Emergency Management Agency (FEMA) in the United States: Voting Information, Flood Map 2019 20200826, Community Base Layers.

- **Category:** government
- **Website:** https://services2.arcgis.com/uGo7PKALPg93ZiO2/arcgis/rest/services
- **API:** https://services2.arcgis.com/uGo7PKALPg93ZiO2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency (…

`government.usgis_federal_emerge_services.list` · `GET /services` · passed 3/3 live tests, ~287 ms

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

### Voting Information (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top1.get` · `GET /services/Voting_Information/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Voting Information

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

### Flood Map 2019 20200826 (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top2.get` · `GET /services/Flood_Map_2019_20200826/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

The FIRM is the basis for floodplain management, mitigation, and insurance activities for the National Flood Insurance Program (NFIP). Insurance applications... -- emergency prep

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

### Community Base Layers (Federal Emergency Management Agency (FEMA))

`government.usgis_federal_emerge_top3.get` · `GET /services/Community_Base_Layers_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~64 ms

Community Base Layers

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

`government.usgis_federal_emerge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Federal Emergency Management Agency (FEMA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Voting_Information"` |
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
    "service": "Voting_Information",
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


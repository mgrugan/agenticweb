# Idaho Department of Fish and Game

Public records and map data published by Idaho Department of Fish and Game in the United States: Game Management Units, Elk Management Zones, IDFG Fishing and Boating Access FFW App.

- **Category:** government
- **Website:** https://services.arcgis.com/FjJI5xHF2dUPVrgK/arcgis/rest/services
- **API:** https://services.arcgis.com/FjJI5xHF2dUPVrgK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Department of Fish and Game

`government.usgis_idaho_departme_services.list` · `GET /services` · passed 3/3 live tests, ~407 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_departme_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Game Management Units (Idaho Department of Fish and Game)

`government.usgis_idaho_departme_top1.get` · `GET /services/GameManagementUnits/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Idaho Fish and Game's Game Management Units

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
  "action": "government.usgis_idaho_departme_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elk Management Zones (Idaho Department of Fish and Game)

`government.usgis_idaho_departme_top2.get` · `GET /services/ElkManagementZones/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Idaho Elk Management Zones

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
  "action": "government.usgis_idaho_departme_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IDFG Fishing and Boating Access FFW App (Idaho Department of Fish and Game)

`government.usgis_idaho_departme_top3.get` · `GET /services/IDFG_Fishing_and_Boating_Access_FFW_App/FeatureServer/1/query` · passed 3/3 live tests, ~157 ms

Active fishing and boating access sites managed by IDFG used by the FFW app.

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
  "action": "government.usgis_idaho_departme_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Idaho Department of Fish and Game

`government.usgis_idaho_departme_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GameManagementUnits"` |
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
  "action": "government.usgis_idaho_departme_rows.get",
  "inputs": {
    "service": "GameManagementUnits",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.


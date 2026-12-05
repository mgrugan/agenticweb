# Michigan Department of Transportation

Public records and map data published by Michigan Department of Transportation in the United States: MDOT Boundaries, MDOT 2026-2029 Statewide Transportation Improvement Program (STIP), National Highway System (NHS).

- **Category:** government
- **Website:** https://mdotgis.state.mi.us/arcgis/rest/services
- **API:** https://mdotgis.state.mi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Michigan Department of Transportation

`government.usgis_mdotgis_state_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mdotgis_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MDOT Boundaries (Michigan Department of Transportation)

`government.usgis_mdotgis_state_top1.get` · `GET /services/Reference/BoundaryPub/FeatureServer/420/query` · passed 3/3 live tests, ~375 ms

MDOT Boundaries Feature Service (BoundaryPub)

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
  "action": "government.usgis_mdotgis_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Highway System (NHS) (Michigan Department of Transportation)

`government.usgis_mdotgis_state_top3.get` · `GET /services/DataAccess/NfcNhsPub/MapServer/364/query` · passed 3/3 live tests, ~446 ms

Michigan's National Highway System (NHS)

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
  "action": "government.usgis_mdotgis_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mdotgis.state.mi.us.

## Not used

- `/services/Planning/MdotStip/FeatureServer/1/query`: failed live test: site returned an error


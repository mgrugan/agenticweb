# California Highway Patrol GIS Unit

Public records and map data published by California Highway Patrol GIS Unit in the United States: California Highway Patrol Office Locations, California Highway Patrol Areas and Divisions.

- **Category:** government
- **Website:** https://services9.arcgis.com/eN3ItO6OZehV2lSW/arcgis/rest/services
- **API:** https://services9.arcgis.com/eN3ItO6OZehV2lSW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Highway Patrol GIS Unit

`government.usgis_california_hig_services.list` · `GET /services` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_hig_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Highway Patrol Office Locations (California Highway Patrol GIS Unit)

`government.usgis_california_hig_top1.get` · `GET /services/CHP_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

California Highway Patrol Area Office and Division Locations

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
  "action": "government.usgis_california_hig_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Highway Patrol Areas and Divisions (California Highway Patrol GIS …

`government.usgis_california_hig_top2.get` · `GET /services/CHP_Areas_and_Divisions/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

CHP Area Offices and Divisions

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
  "action": "government.usgis_california_hig_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Highway Patrol GIS Unit

`government.usgis_california_hig_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CHP_Locations"` |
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
  "action": "government.usgis_california_hig_rows.get",
  "inputs": {
    "service": "CHP_Locations",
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


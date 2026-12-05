# gis3.montgomerycountymd.gov

Public records and map data published by gis3.montgomerycountymd.gov in the United States: State & Municipal Facilities, MARC Train Stations in Mont Co, Community Safety - Police Beat Montgomery Co (GDX).

- **Category:** government
- **Website:** https://gis3.montgomerycountymd.gov/arcgis/rest/services
- **API:** https://gis3.montgomerycountymd.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis3.montgomerycountymd.gov

`government.usgis_gis3_montgomer_services.list` · `GET /services` · passed 3/3 live tests, ~438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis3_montgomer_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State & Municipal Facilities (gis3.montgomerycountymd.gov)

`government.usgis_gis3_montgomer_top1.get` · `GET /services/ploi/state_municipal_government/FeatureServer/0/query` · passed 3/3 live tests, ~565 ms

State & Municipal Facilities (a Places of Interest aka PLOI layer) [SDE.LOCATIONS, SDE.State_Muni]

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
  "action": "government.usgis_gis3_montgomer_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MARC Train Stations in Mont Co (gis3.montgomerycountymd.gov)

`government.usgis_gis3_montgomer_top2.get` · `GET /services/ploi/marc/FeatureServer/0/query` · passed 3/3 live tests, ~594 ms

MARC Commuter Rail Stations from TEBS-GIS database (a Places of Interest aka PLOI layer) [SDE.LOCATIONS, SDE.Marc]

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
  "action": "government.usgis_gis3_montgomer_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Safety - Police Beat Montgomery Co (GDX) (gis3.montgomerycountymd.gov)

`government.usgis_gis3_montgomer_top3.get` · `GET /services/GDX/police_beat/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Police beats in Montgomery County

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
  "action": "government.usgis_gis3_montgomer_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis3.montgomerycountymd.gov.


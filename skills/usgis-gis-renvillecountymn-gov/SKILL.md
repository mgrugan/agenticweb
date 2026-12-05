# gis.renvillecountymn.gov

Public records and map data published by gis.renvillecountymn.gov in the United States: Countywide Utilities, Elections, Hydrology.

- **Category:** government
- **Website:** https://gis.renvillecountymn.gov/arcgis/rest/services
- **API:** https://gis.renvillecountymn.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.renvillecountymn.gov

`government.usgis_gis_renvilleco_services.list` · `GET /services` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_renvilleco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Countywide Utilities (gis.renvillecountymn.gov)

`government.usgis_gis_renvilleco_top1.get` · `GET /services/CountywideUtilities/FeatureServer/1/query` · passed 3/3 live tests, ~63 ms

The representations of countywide utilities including; electricity & telephone coverage areas, liquid & gas pipelines and broadband fiber cable.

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
  "action": "government.usgis_gis_renvilleco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elections (gis.renvillecountymn.gov)

`government.usgis_gis_renvilleco_top2.get` · `GET /services/Elections/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

The published representation of the various election related data layers. Including; County Commissioner Districts, Township & City Council, School Board, State & US House of Rep, State and US Senate, Voting Precincts and Polling Places.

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
  "action": "government.usgis_gis_renvilleco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hydrology (gis.renvillecountymn.gov)

`government.usgis_gis_renvilleco_top3.get` · `GET /services/Environmental/Hydrology/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

All hydrology layers for Renville County including; Streams, Waterbodies, National Wetland Inventory, Public Water Inventory and Major Watersheds. All data originally sourced from Minnesota state data sets.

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
  "action": "government.usgis_gis_renvilleco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.renvillecountymn.gov

`government.usgis_gis_renvilleco_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CountywideUtilities"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_gis_renvilleco_rows.get",
  "inputs": {
    "service": "CountywideUtilities",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.renvillecountymn.gov.


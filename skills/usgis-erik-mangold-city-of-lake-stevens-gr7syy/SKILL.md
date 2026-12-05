# Erik Mangold City of Lake Stevens.

Public records and map data published by Erik Mangold City of Lake Stevens. in the United States: Park Assets Disc Golf Water Management Electric Plugs, OG Stormwater Data Versioned V3 MIL1, Capital Projects All.

- **Category:** government
- **Website:** https://services.arcgis.com/gr7sYYW0YAciUIIG/arcgis/rest/services
- **API:** https://services.arcgis.com/gr7sYYW0YAciUIIG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Erik Mangold City of Lake Stevens

`government.usgis_erik_mangold_c_services.list` · `GET /services` · passed 3/3 live tests, ~199 ms

List the map data services published by Erik Mangold City of Lake Stevens.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_erik_mangold_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Park Assets Disc Golf Water Management Electric Plugs (Erik Mangold City of L…

`government.usgis_erik_mangold_c_top1.get` · `GET /services/Park_Assets___Disc_Golf_Water_Management_Electric_Plugs/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

This service tracks Park department Electrical Plugs, Disc Golf Baskets, Tee Boxes, Water Meters, and Water Hookups.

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
  "action": "government.usgis_erik_mangold_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OG Stormwater Data Versioned V3 MIL1 (Erik Mangold City of Lake Stevens.)

`government.usgis_erik_mangold_c_top2.get` · `GET /services/OG_Stormwater_Data_Versioned_V3_MIL1/FeatureServer/0/query` · passed 3/3 live tests, ~192 ms

Stormwater data for opengov.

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
  "action": "government.usgis_erik_mangold_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Capital Projects All (Erik Mangold City of Lake Stevens.)

`government.usgis_erik_mangold_c_top3.get` · `GET /services/Capital_Projects___All/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Contains all capital projects for the next 6 years.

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
  "action": "government.usgis_erik_mangold_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Erik Mangold City of Lake Stevens

`government.usgis_erik_mangold_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

Get rows from any data layer published by Erik Mangold City of Lake Stevens.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Park_Assets___Disc_Golf_Water_Management_Electric_Plugs"` |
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
  "action": "government.usgis_erik_mangold_c_rows.get",
  "inputs": {
    "service": "Park_Assets___Disc_Golf_Water_Management_Electric_Plugs",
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


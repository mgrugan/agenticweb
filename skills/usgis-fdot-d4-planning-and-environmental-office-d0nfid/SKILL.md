# FDOT D4 Planning and Environmental Office.

Public records and map data published by FDOT D4 Planning and Environmental Office. in the United States: FL LOCAL ROUTES local only density urban, 2022 LOS Final Results, Stracnet.

- **Category:** government
- **Website:** https://services2.arcgis.com/d0NFID1O0ng4wccB/arcgis/rest/services
- **API:** https://services2.arcgis.com/d0NFID1O0ng4wccB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FDOT D4 Planning and Environmental Of…

`government.usgis_fdot_d4_planni_services.list` · `GET /services` · passed 3/3 live tests, ~3334 ms

List the map data services published by FDOT D4 Planning and Environmental Office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fdot_d4_planni_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FL LOCAL ROUTES local only density urban (FDOT D4 Planning and Environmental …

`government.usgis_fdot_d4_planni_top1.get` · `GET /services/FL_LOCAL_ROUTES_local_only_density_urban/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

The local routes dataset is comprised of a subset of TIGER street centerlines and local roadway GIS data received from local entities (meant to represent local roads currently not present in FDOT's Roadway Characteristics Inventory LRS), RCI LRS connectors, and RCI LRS dual allignments. Used in con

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
  "action": "government.usgis_fdot_d4_planni_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stracnet (FDOT D4 Planning and Environmental Office.)

`government.usgis_fdot_d4_planni_top3.get` · `GET /services/Stracnet/FeatureServer/6/query` · passed 3/3 live tests, ~77 ms

The North American Rail Network (NARN) Rail Lines dataset from Geospatial at United States Department of Transportation - Bureau of Transportation Statistics for the state of Florida.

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
  "action": "government.usgis_fdot_d4_planni_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FDOT D4 Planning and Environmental …

`government.usgis_fdot_d4_planni_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~10 ms

Get rows from any data layer published by FDOT D4 Planning and Environmental Office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FL_LOCAL_ROUTES_local_only_density_urban"` |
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
  "action": "government.usgis_fdot_d4_planni_rows.get",
  "inputs": {
    "service": "FL_LOCAL_ROUTES_local_only_density_urban",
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

## Not used

- `/services/2022_LOS_Final_Results_Oct_21/FeatureServer/0/query`: failed live test: site returned an error


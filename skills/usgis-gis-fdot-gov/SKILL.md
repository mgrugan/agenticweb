# gis.fdot.gov

Public records and map data published by gis.fdot.gov in the United States: Work Program - Current, Active Construction Projects, Crashes All.

- **Category:** government
- **Website:** https://gis.fdot.gov/arcgis/rest/services
- **API:** https://gis.fdot.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.fdot.gov

`government.usgis_gis_fdot_services.list` · `GET /services` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_fdot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Work Program - Current (gis.fdot.gov)

`government.usgis_gis_fdot_top1.get` · `GET /services/Work_Program_Current/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

The Work Program Current layer is created from an extract of the Florida Department of Transportation’s Work Program Administration system.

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
  "action": "government.usgis_gis_fdot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Active Construction Projects (gis.fdot.gov)

`government.usgis_gis_fdot_top2.get` · `GET /services/Active_Construction_Projects/FeatureServer/1/query` · passed 3/3 live tests, ~176 ms

All mappable contract data pulled from Site Manager.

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
  "action": "government.usgis_gis_fdot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crashes All (gis.fdot.gov)

`government.usgis_gis_fdot_top3.get` · `GET /services/Crashes_All/FeatureServer/0/query` · passed 3/3 live tests, ~1012 ms

Map & Feature service of statewide crash data from the FDOT State Safety Office.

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
  "action": "government.usgis_gis_fdot_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.fdot.gov

`government.usgis_gis_fdot_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Work_Program_Current"` |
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
  "action": "government.usgis_gis_fdot_rows.get",
  "inputs": {
    "service": "Work_Program_Current",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.fdot.gov.


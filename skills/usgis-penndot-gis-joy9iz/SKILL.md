# PennDOT GIS

Public records and map data published by PennDOT GIS in the United States: Pennsylvania Boundary Mask, Municipality Contact, Safety Restricted Roads.

- **Category:** government
- **Website:** https://services1.arcgis.com/jOy9iZUXBy03ojXb/arcgis/rest/services
- **API:** https://services1.arcgis.com/jOy9iZUXBy03ojXb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PennDOT GIS

`government.usgis_penndot_gis_jo_services.list` · `GET /services` · passed 3/3 live tests, ~214 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_penndot_gis_jo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pennsylvania Boundary Mask (PennDOT GIS)

`government.usgis_penndot_gis_jo_top1.get` · `GET /services/PA_STATE_CUTOUT/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Cut-out-area of Pennsylvania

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
  "action": "government.usgis_penndot_gis_jo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipality Contact (PennDOT GIS)

`government.usgis_penndot_gis_jo_top2.get` · `GET /services/Municipality_Contact/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Municipality Layer with Contact Information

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
  "action": "government.usgis_penndot_gis_jo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Safety Restricted Roads (PennDOT GIS)

`government.usgis_penndot_gis_jo_top3.get` · `GET /services/Safety_Restricted_Roads/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Safety restricted roads in Pennsylvania.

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
  "action": "government.usgis_penndot_gis_jo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PennDOT GIS

`government.usgis_penndot_gis_jo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PA_STATE_CUTOUT"` |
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
  "action": "government.usgis_penndot_gis_jo_rows.get",
  "inputs": {
    "service": "PA_STATE_CUTOUT",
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


# Data made available by the Government of Manitoba

Public records and map data published by Data made available by the Government of Manitoba in the United States: Canada Lands Parcel Mapping, Manitoba Township System Parcels, Alberta Township System Parcels.

- **Category:** government
- **Website:** https://services7.arcgis.com/hFo7GO2CrHDM1QVm/arcgis/rest/services
- **API:** https://services7.arcgis.com/hFo7GO2CrHDM1QVm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data made available by the Government…

`government.usgis_data_made_avai_services.list` · `GET /services` · passed 3/3 live tests, ~217 ms

List the map data services published by Data made available by the Government of Manitoba

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_made_avai_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Canada Lands Parcel Mapping (Data made available by the Government of Manitoba)

`government.usgis_data_made_avai_top1.get` · `GET /services/ParcelTime/FeatureServer/0/query` · passed 3/3 live tests, ~188 ms

Authoritative parcel mapping for Canada Lands maintained by Natural Resources Canada. The service provides national cadastral boundaries and related registry attributes for GIS and land management use and is updated weekly.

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
  "action": "government.usgis_data_made_avai_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Manitoba Township System Parcels (Data made available by the Government of Ma…

`government.usgis_data_made_avai_top2.get` · `GET /services/Manitoba_Corrected/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Parcel boundaries representing township system parcels (original survey) in Manitoba.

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
  "action": "government.usgis_data_made_avai_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alberta Township System Parcels (Data made available by the Government of Man…

`government.usgis_data_made_avai_top3.get` · `GET /services/ATS/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Parcel boundaries representing township system parcels (original survey) in Alberta.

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
  "action": "government.usgis_data_made_avai_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data made available by the Governme…

`government.usgis_data_made_avai_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~23 ms

Get rows from any data layer published by Data made available by the Government of Manitoba

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelTime"` |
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
  "action": "government.usgis_data_made_avai_rows.get",
  "inputs": {
    "service": "ParcelTime",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.


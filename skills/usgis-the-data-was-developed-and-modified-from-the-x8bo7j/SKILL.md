# The data was developed and modified from the NRPA GIS Data Model.

Public records and map data published by The data was developed and modified from the NRPA GIS Data Model. in the United States: TTC Amenity Points, TTC Amenity CompSignView.

- **Category:** government
- **Website:** https://services7.arcgis.com/X8BO7jvq5nMMymtB/arcgis/rest/services
- **API:** https://services7.arcgis.com/X8BO7jvq5nMMymtB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The data was developed and modified f…

`government.usgis_the_data_was_d_services.list` · `GET /services` · passed 3/3 live tests, ~346 ms

List the map data services published by The data was developed and modified from the NRPA GIS Data Model.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_data_was_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TTC Amenity Points (The data was developed and modified from the NRPA GIS Dat…

`government.usgis_the_data_was_d_top1.get` · `GET /services/TTC_Amenity_Points/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

The Trail Conservancy Signs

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
  "action": "government.usgis_the_data_was_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TTC Amenity CompSignView (The data was developed and modified from the NRPA G…

`government.usgis_the_data_was_d_top2.get` · `GET /services/TTC_Amenity_CompSignView/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

The Trail Conservancy Signs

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
  "action": "government.usgis_the_data_was_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The data was developed and modified…

`government.usgis_the_data_was_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~110 ms

Get rows from any data layer published by The data was developed and modified from the NRPA GIS Data Model.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TTC_Amenity_Points"` |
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
  "action": "government.usgis_the_data_was_d_rows.get",
  "inputs": {
    "service": "TTC_Amenity_Points",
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


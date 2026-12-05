# New Jersey State Agriculture Development Committee

Public records and map data published by New Jersey State Agriculture Development Committee in the United States: Preserved Farmland of New Jersey, New Jersey Agricultural Development Areas, County PIG Target Farms.

- **Category:** government
- **Website:** https://services.arcgis.com/gzSkSfQGxyX6dicF/arcgis/rest/services
- **API:** https://services.arcgis.com/gzSkSfQGxyX6dicF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Jersey State Agriculture Developm…

`government.usgis_new_jersey_sta_services.list` · `GET /services` · passed 3/3 live tests, ~172 ms

List the map data services published by New Jersey State Agriculture Development Committee

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_jersey_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Preserved Farmland of New Jersey (New Jersey State Agriculture Development Co…

`government.usgis_new_jersey_sta_top1.get` · `GET /services/NJFPP_Preserved_Farms/FeatureServer/0/query` · passed 3/3 live tests, ~396 ms

This New Jersey Farmland Preservation Program (NJFPP) dataset was developed as a geospatial inventory of farms preserved by the State Agriculture Development Committee (SADC) and its partners. The dataset represents the current configuration the preserved farms reflecting approved and completed post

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
  "action": "government.usgis_new_jersey_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Jersey State Agriculture Develo…

`government.usgis_new_jersey_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~108 ms

Get rows from any data layer published by New Jersey State Agriculture Development Committee

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NJFPP_Preserved_Farms"` |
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
  "action": "government.usgis_new_jersey_sta_rows.get",
  "inputs": {
    "service": "NJFPP_Preserved_Farms",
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

## Not used

- `/services/New_Jersey_Agricultural_Development_Areas/FeatureServer/0/query`: failed live test: site returned an error
- `/services/County_PIG_Target_Farms/FeatureServer/0/query`: failed live test: site returned an error


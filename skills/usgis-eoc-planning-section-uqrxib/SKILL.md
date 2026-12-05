# EOC Planning Section

Public records and map data published by EOC Planning Section in the United States: Freshet Sandbags (view), Parcels and BCA Table for Public View.

- **Category:** government
- **Website:** https://services1.arcgis.com/UQRxibT91qYLnH5x/arcgis/rest/services
- **API:** https://services1.arcgis.com/UQRxibT91qYLnH5x/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EOC Planning Section

`government.usgis_eoc_planning_s_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eoc_planning_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Freshet Sandbags (view) (EOC Planning Section)

`government.usgis_eoc_planning_s_top1.get` · `GET /services/Freshet_Sandbags_View/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Locations where Sandbags/Sand/Prefilled Sandbags are provided to property owners to help protect their property in Freshet Events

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
  "action": "government.usgis_eoc_planning_s_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels and BCA Table for Public View (EOC Planning Section)

`government.usgis_eoc_planning_s_top2.get` · `GET /services/BCA_Table_for_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Parcel and address information for public viewing on Central Okanagan Emergency Managements Public Information Portal.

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
  "action": "government.usgis_eoc_planning_s_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EOC Planning Section

`government.usgis_eoc_planning_s_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Freshet_Sandbags_View"` |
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
  "action": "government.usgis_eoc_planning_s_rows.get",
  "inputs": {
    "service": "Freshet_Sandbags_View",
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


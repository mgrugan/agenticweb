# Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

Public records and map data published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio in the United States: Sidewalk Inventory, sidewalk selection Export Output.

- **Category:** government
- **Website:** https://services6.arcgis.com/56j3VIv8TWhjUfiQ/arcgis/rest/services
- **API:** https://services6.arcgis.com/56j3VIv8TWhjUfiQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mid-Ohio Regional Planning Commission…

`government.usgis_mid_ohio_regio_services.list` · `GET /services` · passed 3/3 live tests, ~119 ms

List the map data services published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mid_ohio_regio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sidewalk Inventory (Mid-Ohio Regional Planning Commission TranSystems Corpora…

`government.usgis_mid_ohio_regio_top1.get` · `GET /services/Sidewalk_Inventory/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

This dataset was developed by TranSystems for the Mid-Ohio Regional Planning Commission (MORPC). This comprehensive sidewalk inventory dataset was created via...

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
  "action": "government.usgis_mid_ohio_regio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mid-Ohio Regional Planning Commissi…

`government.usgis_mid_ohio_regio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

Get rows from any data layer published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sidewalk_Inventory"` |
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
  "action": "government.usgis_mid_ohio_regio_rows.get",
  "inputs": {
    "service": "Sidewalk_Inventory",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/sidewalk_selection_Export_Output/FeatureServer/0/query`: failed live test: site returned an error


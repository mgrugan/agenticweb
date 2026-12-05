# U.S. Forest Service

Public records and map data published by U.S. Forest Service in the United States: DeerCreekProjectData 20221122, ACP Align VA 20180319, USFWS - Northern long-eared bat: current range.

- **Category:** government
- **Website:** https://services6.arcgis.com/cGI8zn9Oo7U9dF6z/arcgis/rest/services
- **API:** https://services6.arcgis.com/cGI8zn9Oo7U9dF6z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Forest Service

`government.usgis_u_s_forest_ser_services.list` · `GET /services` · passed 3/3 live tests, ~471 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_forest_ser_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DeerCreekProjectData 20221122 (U.S. Forest Service)

`government.usgis_u_s_forest_ser_top1.get` · `GET /services/DeerCreekProjectData_20221122/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

The feature service displays data layers describing Project Actions associated with the Deer Creek forest management project, proposed for the Monongahela National Forest in West Virginia.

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
  "action": "government.usgis_u_s_forest_ser_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Forest Service

`government.usgis_u_s_forest_ser_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DeerCreekProjectData_20221122"` |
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
  "action": "government.usgis_u_s_forest_ser_rows.get",
  "inputs": {
    "service": "DeerCreekProjectData_20221122",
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

- `/services/ACP_Align_VA_20180319/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Northern_long_eared_bat_current_range/FeatureServer/0/query`: failed live test: site returned an error


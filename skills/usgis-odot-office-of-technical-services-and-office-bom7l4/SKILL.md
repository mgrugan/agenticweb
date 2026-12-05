# ODOT Office of Technical Services and Office of Data Governance

Public records and map data published by ODOT Office of Technical Services and Office of Data Governance in the United States: bike boulevard crossings, Spartanburg Crashes, CrashData gdb.

- **Category:** government
- **Website:** https://services6.arcgis.com/bom7L4u7y1k0qkF1/arcgis/rest/services
- **API:** https://services6.arcgis.com/bom7L4u7y1k0qkF1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services and…

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~639 ms

List the map data services published by ODOT Office of Technical Services and Office of Data Governance

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Spartanburg Crashes (ODOT Office of Technical Services and Office of Data Gov…

`government.usgis_odot_office_of_top2.get` · `GET /services/Spartanburg_Crashes/FeatureServer/4/query` · passed 3/3 live tests, ~84 ms

All crashes for spartanburg county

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
  "action": "government.usgis_odot_office_of_top2.get",
  "inputs": {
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

- `/services/bike_boulevard_crossings/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CrashData_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


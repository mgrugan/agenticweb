# Alaska Division of Forestry & Fire Protection

Public records and map data published by Alaska Division of Forestry & Fire Protection in the United States: Alaska Forestry Resource Management Boundaries, DEPRACATED Alaska Place Names GNIS, Alaska Community Maps (NOAA OCM).

- **Category:** government
- **Website:** https://services1.arcgis.com/7HDiw78fcUiM2BWn/arcgis/rest/services
- **API:** https://services1.arcgis.com/7HDiw78fcUiM2BWn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Alaska Forestry Resource Management Boundaries (Alaska Division of Forestry &…

`government.usgis_alaska_divisio_top1.get` · `GET /services/Resource_Management_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Administrative boundaries and associated contact phone numbers for Alaska Division of Forestry & Fire Protection resource-management areas statewide.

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
  "action": "government.usgis_alaska_divisio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Alaska Division of Forestry & Fire …

`government.usgis_alaska_divisio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Alaska Division of Forestry & Fire Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Resource_Management_Boundaries"` |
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
  "action": "government.usgis_alaska_divisio_rows.get",
  "inputs": {
    "service": "Resource_Management_Boundaries",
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

## Not used

- `/services`: failed live test: unstable response shape
- `/services/Alaska_Place_Names/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Merge_NOAA_OCM_gdb/FeatureServer/0/query`: failed live test: site returned an error


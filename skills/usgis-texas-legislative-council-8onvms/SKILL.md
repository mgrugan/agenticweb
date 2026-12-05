# Texas Legislative Council

Public records and map data published by Texas Legislative Council in the United States: 1896 African Americans WFL1, Response Sections2022, Response Districts2022.

- **Category:** government
- **Website:** https://services1.arcgis.com/8onVmslF2KXErTHT/arcgis/rest/services
- **API:** https://services1.arcgis.com/8onVmslF2KXErTHT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Legislative Council

`government.usgis_texas_legislat_services.list` · `GET /services` · passed 3/3 live tests, ~285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_legislat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 1896 African Americans WFL1 (Texas Legislative Council)

`government.usgis_texas_legislat_top1.get` · `GET /services/_1896_African_Americans_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Map of 1896 digitized Sanborn maps and 1897 city directory information, focused on African Americans listed in the directory.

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
  "action": "government.usgis_texas_legislat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Legislative Council

`government.usgis_texas_legislat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"_1896_African_Americans_WFL1"` |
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
  "action": "government.usgis_texas_legislat_rows.get",
  "inputs": {
    "service": "_1896_African_Americans_WFL1",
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

- `/services/Response_Sections2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Response_Districts2022/FeatureServer/0/query`: failed live test: site returned an error


# McHenry County Division of Transportation

Public records and map data published by McHenry County Division of Transportation in the United States: Other District Boundaries, Active Transportation Features, NRCS Soils.

- **Category:** government
- **Website:** https://services1.arcgis.com/6iYC5AXXYapRVNzl/arcgis/rest/services
- **API:** https://services1.arcgis.com/6iYC5AXXYapRVNzl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by McHenry County Division of Transporta…

`government.usgis_mchenry_county_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

List the map data services published by McHenry County Division of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mchenry_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Other District Boundaries (McHenry County Division of Transportation)

`government.usgis_mchenry_county_top1.get` · `GET /services/Other_District_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Other District Boundaries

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
  "action": "government.usgis_mchenry_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NRCS Soils (McHenry County Division of Transportation)

`government.usgis_mchenry_county_top3.get` · `GET /services/NRCS_Soils/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

NRCS Soils , McHenry County, Illinois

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
  "action": "government.usgis_mchenry_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by McHenry County Division of Transpor…

`government.usgis_mchenry_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~59 ms

Get rows from any data layer published by McHenry County Division of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Other_District_Boundaries"` |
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
  "action": "government.usgis_mchenry_county_rows.get",
  "inputs": {
    "service": "Other_District_Boundaries",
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

- `/services/ActiveTransportation_gdb/FeatureServer/0/query`: failed live test: site returned an error


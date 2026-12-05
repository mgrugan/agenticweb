# Florida Department of Agriculture and Consumer Services (FDACS).

Public records and map data published by Florida Department of Agriculture and Consumer Services (FDACS). in the United States: Florida Counties, Food Banks, 2019, AQUACULTURE LEASE AREAS2010.

- **Category:** government
- **Website:** https://services1.arcgis.com/T0NPfOCJr9tmBN93/arcgis/rest/services
- **API:** https://services1.arcgis.com/T0NPfOCJr9tmBN93/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Agriculture and…

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~283 ms

List the map data services published by Florida Department of Agriculture and Consumer Services (FDACS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Florida Counties (Florida Department of Agriculture and Consumer Services (FD…

`government.usgis_florida_depart_top1.get` · `GET /services/Florida_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~37 ms

County boundaries for the state of Florida.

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
  "action": "government.usgis_florida_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Department of Agriculture a…

`government.usgis_florida_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

Get rows from any data layer published by Florida Department of Agriculture and Consumer Services (FDACS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Florida_Counties"` |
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
  "action": "government.usgis_florida_depart_rows.get",
  "inputs": {
    "service": "Florida_Counties",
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

- `/services/foodbanks_2019/FeatureServer/0/query`: failed live test: site returned an error
- `/services/AQUACULTURE_LEASE_AREAS2010/FeatureServer/0/query`: failed live test: site returned an error


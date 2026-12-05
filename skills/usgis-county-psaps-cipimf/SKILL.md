# County PSAPs

Public records and map data published by County PSAPs in the United States: DNR Managed Units, Nebraska Fire Districts Map.

- **Category:** government
- **Website:** https://services5.arcgis.com/ciPiMfgO8Qc2Ubuf/arcgis/rest/services
- **API:** https://services5.arcgis.com/ciPiMfgO8Qc2Ubuf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County PSAPs

`government.usgis_county_psaps_c_services.list` · `GET /services` · passed 3/3 live tests, ~161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_psaps_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DNR Managed Units (County PSAPs)

`government.usgis_county_psaps_c_top1.get` · `GET /services/DNR_Managed_Units/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

DNR Managed Units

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
  "action": "government.usgis_county_psaps_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County PSAPs

`government.usgis_county_psaps_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DNR_Managed_Units"` |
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
  "action": "government.usgis_county_psaps_c_rows.get",
  "inputs": {
    "service": "DNR_Managed_Units",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Nebraska_Fire_Districts_Map_/FeatureServer/0/query`: failed live test: site returned an error


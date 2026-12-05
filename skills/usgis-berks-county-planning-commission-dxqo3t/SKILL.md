# Berks County Planning Commission

Public records and map data published by Berks County Planning Commission in the United States: Zoning, BERKS COUNTY MUHLENBERG PARCEL LAYER, Streams.

- **Category:** government
- **Website:** https://services8.arcgis.com/Dxqo3tbUvtPyDn4a/arcgis/rest/services
- **API:** https://services8.arcgis.com/Dxqo3tbUvtPyDn4a/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Berks County Planning Commission

`government.usgis_berks_county_p_services.list` · `GET /services` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_berks_county_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (Berks County Planning Commission)

`government.usgis_berks_county_p_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~200 ms

LAST UPDATED: 5/21/2018. To provide municipal land use regulations countywide.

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
  "action": "government.usgis_berks_county_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streams (Berks County Planning Commission)

`government.usgis_berks_county_p_top3.get` · `GET /services/Streams/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

LAST UPDATED: August 24, 2012. This dataset is intended to provide a coverage for various mapping and analysis needs for the Berks County Planning Commission.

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
  "action": "government.usgis_berks_county_p_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Berks County Planning Commission

`government.usgis_berks_county_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning"` |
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
  "action": "government.usgis_berks_county_p_rows.get",
  "inputs": {
    "service": "Zoning",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/BERKS_COUNTY_MUHLENBERG_PARCEL_LAYER/FeatureServer/0/query`: failed live test: site returned an error


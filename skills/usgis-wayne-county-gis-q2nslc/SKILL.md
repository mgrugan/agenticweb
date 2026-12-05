# Wayne County GIS

Public records and map data published by Wayne County GIS in the United States: Address Points, TaxParcels, Water Company.

- **Category:** government
- **Website:** https://services5.arcgis.com/q2nSlChj7QgGTANO/arcgis/rest/services
- **API:** https://services5.arcgis.com/q2nSlChj7QgGTANO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wayne County GIS

`government.usgis_wayne_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wayne_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address Points (Wayne County GIS)

`government.usgis_wayne_county_g_top1.get` · `GET /services/Address_Points/FeatureServer/132/query` · passed 3/3 live tests, ~153 ms

Layer that shows the current address points for Wayne County. Feature is updated daily.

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
  "action": "government.usgis_wayne_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TaxParcels (Wayne County GIS)

`government.usgis_wayne_county_g_top2.get` · `GET /services/Parcels/FeatureServer/14/query` · passed 3/3 live tests, ~106 ms

Tax Parcels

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
  "action": "government.usgis_wayne_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wayne County GIS

`government.usgis_wayne_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Address_Points"` |
| `layer` | yes | integer | `132` |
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
  "action": "government.usgis_wayne_county_g_rows.get",
  "inputs": {
    "service": "Address_Points",
    "layer": 132,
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

- `/services/Water_Company/FeatureServer/0/query`: failed live test: site returned an error


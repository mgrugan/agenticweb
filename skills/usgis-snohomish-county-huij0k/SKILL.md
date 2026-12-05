# Snohomish County

Public records and map data published by Snohomish County in the United States: Water Sewer Storm Infrastructure WFL1, Snohomish Parcels & Addresses - EnerGov, Streets City Limit Shp.

- **Category:** government
- **Website:** https://services9.arcgis.com/hUiJ0kKwHN6Cf0DY/arcgis/rest/services
- **API:** https://services9.arcgis.com/hUiJ0kKwHN6Cf0DY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Snohomish County

`government.usgis_snohomish_coun_services.list` · `GET /services` · passed 3/3 live tests, ~429 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_snohomish_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Sewer Storm Infrastructure WFL1 (Snohomish County)

`government.usgis_snohomish_coun_top1.get` · `GET /services/Water__Sewer__Storm_Infrastructure_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~62 ms

Water Sewer Storm Infrastructure WFL1, published by Snohomish County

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
  "action": "government.usgis_snohomish_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Snohomish Parcels & Addresses - EnerGov (Snohomish County)

`government.usgis_snohomish_coun_top2.get` · `GET /services/EnerGov_AddrParcels/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Site addresses and parcel data for the City of Snohomish and UGA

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
  "action": "government.usgis_snohomish_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Snohomish County

`government.usgis_snohomish_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Water__Sewer__Storm_Infrastructure_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_snohomish_coun_rows.get",
  "inputs": {
    "service": "Water__Sewer__Storm_Infrastructure_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Streets_City_Limit_Shp/FeatureServer/0/query`: failed live test: site returned an error


# gis.dgcoks.gov

Public records and map data published by gis.dgcoks.gov in the United States: Tax Parcel, Douglas County, Kansas Boundary.

- **Category:** government
- **Website:** https://gis.dgcoks.gov/server/rest/services
- **API:** https://gis.dgcoks.gov/server/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dgcoks.gov

`government.usgis_gis_dgcoks_services.list` · `GET /services` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dgcoks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcel (gis.dgcoks.gov)

`government.usgis_gis_dgcoks_top1.get` · `GET /services/Tax_Parcel/FeatureServer/0/query` · passed 3/3 live tests, ~688 ms

Tax Parcels in Douglas County, Kansas.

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
  "action": "government.usgis_gis_dgcoks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Douglas County, Kansas Boundary (gis.dgcoks.gov)

`government.usgis_gis_dgcoks_top2.get` · `GET /services/County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~1333 ms

Boundary of Douglas County, Kansas as published by Douglas County, Kansas GIS.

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
  "action": "government.usgis_gis_dgcoks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.dgcoks.gov

`government.usgis_gis_dgcoks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tax_Parcel"` |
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
  "action": "government.usgis_gis_dgcoks_rows.get",
  "inputs": {
    "service": "Tax_Parcel",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dgcoks.gov.


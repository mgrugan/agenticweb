# gis.co.morris.nj.us

Public records and map data published by gis.co.morris.nj.us in the United States: Morris County Parcels with ModIV, Morris County Parcels, Morris County Zoning.

- **Category:** government
- **Website:** https://gis.co.morris.nj.us/server/rest/services
- **API:** https://gis.co.morris.nj.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.morris.nj.us

`government.usgis_gis_morris_nj_services.list` · `GET /services` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_morris_nj_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Morris County Parcels with ModIV (gis.co.morris.nj.us)

`government.usgis_gis_morris_nj_top1.get` · `GET /services/BaseFeatures/Morris_County_Parcels_with_ModIV/FeatureServer/0/query` · passed 3/3 live tests, ~1666 ms

Parcel feature of Morris County, New Jersey with ModIV attributes joined.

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
  "action": "government.usgis_gis_morris_nj_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Morris County Parcels (gis.co.morris.nj.us)

`government.usgis_gis_morris_nj_top2.get` · `GET /services/BaseFeatures/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~908 ms

Simple view of parcels for Morris County, New Jersey.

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
  "action": "government.usgis_gis_morris_nj_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Morris County Zoning (gis.co.morris.nj.us)

`government.usgis_gis_morris_nj_top3.get` · `GET /services/Zoning/Morris_County_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

The Zoning layer depicts the zoning classification of land within Morris County, New Jersey. The layer assists the Morris County Office of Planning and Preservation with general planning studies, build-out projections (for example, for Wastewater Management Plans) and Farmland Preservation assessmen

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
  "action": "government.usgis_gis_morris_nj_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.morris.nj.us.


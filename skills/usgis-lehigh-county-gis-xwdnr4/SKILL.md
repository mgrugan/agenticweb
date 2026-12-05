# Lehigh County GIS

Public records and map data published by Lehigh County GIS in the United States: Assessment Parcels, FloodZones, MunicipalBoundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/XWDNR4PQlDQwrRCL/arcgis/rest/services
- **API:** https://services1.arcgis.com/XWDNR4PQlDQwrRCL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lehigh County GIS

`government.usgis_lehigh_county_services.list` · `GET /services` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lehigh_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Assessment Parcels (Lehigh County GIS)

`government.usgis_lehigh_county_top1.get` · `GET /services/ATestParcel/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Monthly updated Parcel and Assessment Information hosted on AGOL.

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
  "action": "government.usgis_lehigh_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FloodZones (Lehigh County GIS)

`government.usgis_lehigh_county_top2.get` · `GET /services/FloodZones/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

Flood Zones for Lehigh County PA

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
  "action": "government.usgis_lehigh_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MunicipalBoundaries (Lehigh County GIS)

`government.usgis_lehigh_county_top3.get` · `GET /services/MunicipalBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Generic Municipal Boundary layer for the districts within Lehigh County PA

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
  "action": "government.usgis_lehigh_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lehigh County GIS

`government.usgis_lehigh_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ATestParcel"` |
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
  "action": "government.usgis_lehigh_county_rows.get",
  "inputs": {
    "service": "ATestParcel",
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


# Navajo County

Public records and map data published by Navajo County in the United States: Parcels, Books, Addresses.

- **Category:** government
- **Website:** https://services.arcgis.com/cghC2lEIpJ2TRrs5/arcgis/rest/services
- **API:** https://services.arcgis.com/cghC2lEIpJ2TRrs5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Navajo County

`government.usgis_navajo_county_services.list` · `GET /services` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_navajo_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Navajo County)

`government.usgis_navajo_county_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~191 ms

This view layer defines the parcel boundaries within Navajo County, providing a geographic reference for land ownership, property assessments, and real estate administration designed for public use.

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
  "action": "government.usgis_navajo_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Books (Navajo County)

`government.usgis_navajo_county_top2.get` · `GET /services/Books/FeatureServer/1/query` · passed 3/3 live tests, ~195 ms

This dataset represents the parcel book boundaries maintained by the Navajo County Assessor's Office, providing a geographic reference for property assessments and land records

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
  "action": "government.usgis_navajo_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Navajo County

`government.usgis_navajo_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_navajo_county_rows.get",
  "inputs": {
    "service": "Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Addresses/FeatureServer/0/query`: failed live test: site returned an error


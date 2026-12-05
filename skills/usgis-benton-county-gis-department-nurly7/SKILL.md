# Benton County GIS Department

Public records and map data published by Benton County GIS Department in the United States: Parcels and Assess, Port Districts, OwnershipTie.

- **Category:** government
- **Website:** https://services7.arcgis.com/NURlY7V8UHl6XumF/arcgis/rest/services
- **API:** https://services7.arcgis.com/NURlY7V8UHl6XumF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Benton County GIS Department

`government.usgis_benton_county_services.list` · `GET /services` · passed 3/3 live tests, ~711 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_benton_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels and Assess (Benton County GIS Department)

`government.usgis_benton_county_top1.get` · `GET /services/Parcels_and_Assess/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Base map data for Parcels and link to Assessors website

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
  "action": "government.usgis_benton_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Port Districts (Benton County GIS Department)

`government.usgis_benton_county_top2.get` · `GET /services/Port_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Polygon geometry dataset showing the boundaries of port districts in Benton County, WA.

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
  "action": "government.usgis_benton_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OwnershipTie (Benton County GIS Department)

`government.usgis_benton_county_top3.get` · `GET /services/OwnershipTie/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Parcel Ownership Tie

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
  "action": "government.usgis_benton_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Benton County GIS Department

`government.usgis_benton_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_and_Assess"` |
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
  "action": "government.usgis_benton_county_rows.get",
  "inputs": {
    "service": "Parcels_and_Assess",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.


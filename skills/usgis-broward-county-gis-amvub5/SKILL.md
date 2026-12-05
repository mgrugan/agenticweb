# Broward County GIS

Public records and map data published by Broward County GIS in the United States: CCParcels, CCBoundary.

- **Category:** government
- **Website:** https://services5.arcgis.com/amVUb5DLd9MURz8U/arcgis/rest/services
- **API:** https://services5.arcgis.com/amVUb5DLd9MURz8U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Broward County GIS

`government.usgis_broward_county_services.list` · `GET /services` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_broward_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CCParcels (Broward County GIS)

`government.usgis_broward_county_top1.get` · `GET /services/CCParcels/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Total Parcel layer provided by Broward County clipped to Cooper City Boundary and joined to the tax roll table for ownership. Current as of 12/01/26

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
  "action": "government.usgis_broward_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CCBoundary (Broward County GIS)

`government.usgis_broward_county_top2.get` · `GET /services/CCBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

A general delineation of city limits of all municipalities and unincorporated areas in Broward County, Florida.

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
  "action": "government.usgis_broward_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Broward County GIS

`government.usgis_broward_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CCParcels"` |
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
  "action": "government.usgis_broward_county_rows.get",
  "inputs": {
    "service": "CCParcels",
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


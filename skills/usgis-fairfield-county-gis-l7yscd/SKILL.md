# Fairfield County GIS

Public records and map data published by Fairfield County GIS in the United States: Parcels, Addresses, Corp Bounds Fill.

- **Category:** government
- **Website:** https://services2.arcgis.com/L7YSCDUQyC7Biss6/arcgis/rest/services
- **API:** https://services2.arcgis.com/L7YSCDUQyC7Biss6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fairfield County GIS

`government.usgis_fairfield_coun_services.list` · `GET /services` · passed 3/3 live tests, ~593 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fairfield_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Fairfield County GIS)

`government.usgis_fairfield_coun_top1.get` · `GET /services/ParcelBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Parcel Boundaries - Fairfield County, Ohio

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
  "action": "government.usgis_fairfield_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (Fairfield County GIS)

`government.usgis_fairfield_coun_top2.get` · `GET /services/AddressesAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Addresses - Fairfield County, Ohio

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
  "action": "government.usgis_fairfield_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Corp Bounds Fill (Fairfield County GIS)

`government.usgis_fairfield_coun_top3.get` · `GET /services/Corporation_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Corporation Boundaries (fill only) from Fairfield County GIS styled for Lancaster basemap.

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
  "action": "government.usgis_fairfield_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Fairfield County GIS

`government.usgis_fairfield_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelBoundaries"` |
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
  "action": "government.usgis_fairfield_coun_rows.get",
  "inputs": {
    "service": "ParcelBoundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.


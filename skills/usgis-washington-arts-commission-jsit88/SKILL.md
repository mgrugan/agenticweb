# Washington Arts Commission

Public records and map data published by Washington Arts Commission in the United States: Current Parcels, Arts Commission, Previous Parcels.

- **Category:** government
- **Website:** https://services.arcgis.com/jsIt88o09Q0r1j8h/arcgis/rest/services
- **API:** https://services.arcgis.com/jsIt88o09Q0r1j8h/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Arts Commission

`government.usgis_washington_art_services.list` · `GET /services` · passed 3/3 live tests, ~232 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_art_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Current Parcels (Washington Arts Commission)

`government.usgis_washington_art_top1.get` · `GET /services/Current_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Washington statewide tax parcel data. Updated April 2026.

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
  "action": "government.usgis_washington_art_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arts Commission (Washington Arts Commission)

`government.usgis_washington_art_top2.get` · `GET /services/Arts_Commission/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Washington State's public arts collection. Updated March 2026.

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
  "action": "government.usgis_washington_art_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Previous Parcels (Washington Arts Commission)

`government.usgis_washington_art_top3.get` · `GET /services/Previous_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Washington statewide tax parcel data. Previous year 2025.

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
  "action": "government.usgis_washington_art_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington Arts Commission

`government.usgis_washington_art_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Current_Parcels"` |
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
  "action": "government.usgis_washington_art_rows.get",
  "inputs": {
    "service": "Current_Parcels",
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


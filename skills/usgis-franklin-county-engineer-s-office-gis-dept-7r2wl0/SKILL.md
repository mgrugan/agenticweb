# Franklin County Engineer's Office GIS Dept

Public records and map data published by Franklin County Engineer's Office GIS Dept in the United States: CondoUnitStack LGIM CYHV, FCEO Jurisdictions, ParcelSalePoints.

- **Category:** government
- **Website:** https://services1.arcgis.com/7r2Wl09a1Apy459r/arcgis/rest/services
- **API:** https://services1.arcgis.com/7r2Wl09a1Apy459r/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Franklin County Engineer's Office GIS…

`government.usgis_franklin_count_services.list` · `GET /services` · passed 3/3 live tests, ~1833 ms

List the map data services published by Franklin County Engineer's Office GIS Dept

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_franklin_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CondoUnitStack LGIM CYHV (Franklin County Engineer's Office GIS Dept)

`government.usgis_franklin_count_top1.get` · `GET /services/CondoUnitStack_LGIM_CYHV/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Service used for Compare Your Home Value(CYHV) parcel valuations.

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
  "action": "government.usgis_franklin_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FCEO Jurisdictions (Franklin County Engineer's Office GIS Dept)

`government.usgis_franklin_count_top2.get` · `GET /services/FCEO_Jurisdictions/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Jurisdiction information for Franklin County, Ohio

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
  "action": "government.usgis_franklin_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ParcelSalePoints (Franklin County Engineer's Office GIS Dept)

`government.usgis_franklin_count_top3.get` · `GET /services/ParcelSalePoints/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Service showing parcel sales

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
  "action": "government.usgis_franklin_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Franklin County Engineer's Office G…

`government.usgis_franklin_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~92 ms

Get rows from any data layer published by Franklin County Engineer's Office GIS Dept

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CondoUnitStack_LGIM_CYHV"` |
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
  "action": "government.usgis_franklin_count_rows.get",
  "inputs": {
    "service": "CondoUnitStack_LGIM_CYHV",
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


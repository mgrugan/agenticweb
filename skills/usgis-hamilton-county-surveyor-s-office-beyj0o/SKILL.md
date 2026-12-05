# Hamilton County Surveyor's Office

Public records and map data published by Hamilton County Surveyor's Office in the United States: Parcels Current, Parks Public View, E911 Centerlines.

- **Category:** government
- **Website:** https://services5.arcgis.com/beYj0ONLvCt8qxHA/arcgis/rest/services
- **API:** https://services5.arcgis.com/beYj0ONLvCt8qxHA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hamilton County Surveyor's Office

`government.usgis_hamilton_count_services.list` · `GET /services` · passed 3/3 live tests, ~267 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hamilton_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels Current (Hamilton County Surveyor's Office)

`government.usgis_hamilton_count_top1.get` · `GET /services/Parcels_Current/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

641863bee8224d14a4fde7ceeb08a1d7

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
  "action": "government.usgis_hamilton_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks Public View (Hamilton County Surveyor's Office)

`government.usgis_hamilton_count_top2.get` · `GET /services/Parks_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Hamilton County park info and amenity data, not editable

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
  "action": "government.usgis_hamilton_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### E911 Centerlines (Hamilton County Surveyor's Office)

`government.usgis_hamilton_count_top3.get` · `GET /services/E911_Centerlines/FeatureServer/8/query` · passed 3/3 live tests, ~100 ms

E911 Centerlines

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
  "action": "government.usgis_hamilton_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Hamilton County Surveyor's Office

`government.usgis_hamilton_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_Current"` |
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
  "action": "government.usgis_hamilton_count_rows.get",
  "inputs": {
    "service": "Parcels_Current",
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


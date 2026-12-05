# Black Hawk County

Public records and map data published by Black Hawk County in the United States: ParcelFabricPublished, Pollinator Habitat Zones - 2026.

- **Category:** government
- **Website:** https://services5.arcgis.com/ya62ECiavqTkK0wv/arcgis/rest/services
- **API:** https://services5.arcgis.com/ya62ECiavqTkK0wv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Black Hawk County

`government.usgis_black_hawk_cou_services.list` · `GET /services` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_black_hawk_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ParcelFabricPublished (Black Hawk County)

`government.usgis_black_hawk_cou_top1.get` · `GET /services/ParcelFabricPublished_gdb/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Black Hawk County GIS layers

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
  "action": "government.usgis_black_hawk_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Black Hawk County

`government.usgis_black_hawk_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelFabricPublished_gdb"` |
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
  "action": "government.usgis_black_hawk_cou_rows.get",
  "inputs": {
    "service": "ParcelFabricPublished_gdb",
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

## Not used

- `/services/Pollinator_Zones/FeatureServer/0/query`: failed live test: site returned an error


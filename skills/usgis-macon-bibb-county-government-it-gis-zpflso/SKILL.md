# Macon-Bibb County Government IT / GIS

Public records and map data published by Macon-Bibb County Government IT / GIS in the United States: RylandTransistionWebMap WFL1, Electoral Districts, County Commissioners.

- **Category:** government
- **Website:** https://services2.arcgis.com/zPFLSOZ5HzUzzTQb/arcgis/rest/services
- **API:** https://services2.arcgis.com/zPFLSOZ5HzUzzTQb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Macon-Bibb County Government IT / GIS

`government.usgis_macon_bibb_cou_services.list` · `GET /services` · passed 3/3 live tests, ~1438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_macon_bibb_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RylandTransistionWebMap WFL1 (Macon-Bibb County Government IT / GIS)

`government.usgis_macon_bibb_cou_top1.get` · `GET /services/RylandTransistionWebMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Ryland Transition Map for pickup beginning January 3rd on Tues-Friday Routes and Current Pickup on Monday Routes.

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
  "action": "government.usgis_macon_bibb_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Electoral Districts (Macon-Bibb County Government IT / GIS)

`government.usgis_macon_bibb_cou_top2.get` · `GET /services/ElectoralDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Territorial subdivisions for electing members to a legislative body along with precinct and polling places.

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
  "action": "government.usgis_macon_bibb_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Commissioners (Macon-Bibb County Government IT / GIS)

`government.usgis_macon_bibb_cou_top3.get` · `GET /services/CountyDistrict/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Macon-Bibb County Government Commissioners Districts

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
  "action": "government.usgis_macon_bibb_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Macon-Bibb County Government IT / GIS

`government.usgis_macon_bibb_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RylandTransistionWebMap_WFL1"` |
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
  "action": "government.usgis_macon_bibb_cou_rows.get",
  "inputs": {
    "service": "RylandTransistionWebMap_WFL1",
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


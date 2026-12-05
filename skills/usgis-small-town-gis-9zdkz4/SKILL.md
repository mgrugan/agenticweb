# Small Town GIS

Public records and map data published by Small Town GIS in the United States: PLSS, OtherCountiesGray, AddressPointsService.

- **Category:** government
- **Website:** https://services5.arcgis.com/9zdKz4c9IFXMrlCe/arcgis/rest/services
- **API:** https://services5.arcgis.com/9zdKz4c9IFXMrlCe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Small Town GIS

`government.usgis_small_town_gis_services.list` · `GET /services` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_small_town_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLSS (Small Town GIS)

`government.usgis_small_town_gis_top1.get` · `GET /services/PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Sections and Townships for Morgan County, Utah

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
  "action": "government.usgis_small_town_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OtherCountiesGray (Small Town GIS)

`government.usgis_small_town_gis_top2.get` · `GET /services/OtherCountiesGray/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

Counties in Utah other than Morgan County.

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
  "action": "government.usgis_small_town_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AddressPointsService (Small Town GIS)

`government.usgis_small_town_gis_top3.get` · `GET /services/AddressPointsService/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Address Points updated 11/21/2024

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
  "action": "government.usgis_small_town_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Small Town GIS

`government.usgis_small_town_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PLSS"` |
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
  "action": "government.usgis_small_town_gis_rows.get",
  "inputs": {
    "service": "PLSS",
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


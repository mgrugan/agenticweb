# Cocoa GIS

Public records and map data published by Cocoa GIS in the United States: Council Districts 2020, cocFireHydrants.

- **Category:** government
- **Website:** https://services1.arcgis.com/Tex1uhbqnOZPx6qT/arcgis/rest/services
- **API:** https://services1.arcgis.com/Tex1uhbqnOZPx6qT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cocoa GIS

`government.usgis_cocoa_gis_tex1_services.list` · `GET /services` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cocoa_gis_tex1_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Council Districts 2020 (Cocoa GIS)

`government.usgis_cocoa_gis_tex1_top1.get` · `GET /services/CouncilDistricts2020/FeatureServer/1/query` · passed 3/3 live tests, ~87 ms

City of Cocoa 2020 Council Districts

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
  "action": "government.usgis_cocoa_gis_tex1_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CocFireHydrants (Cocoa GIS)

`government.usgis_cocoa_gis_tex1_top2.get` · `GET /services/cocFireHydrants/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Fire Hydrants within Cocoa City Limits.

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
  "action": "government.usgis_cocoa_gis_tex1_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Cocoa GIS

`government.usgis_cocoa_gis_tex1_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~25 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CouncilDistricts2020"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_cocoa_gis_tex1_rows.get",
  "inputs": {
    "service": "CouncilDistricts2020",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.


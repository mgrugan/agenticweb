# Purdue University

Public records and map data published by Purdue University in the United States: Public Purdue Arboretum Plants, Public Campus Landscape Features, Public Trees.

- **Category:** government
- **Website:** https://services.arcgis.com/Mh1AYiEF22sva4s8/arcgis/rest/services
- **API:** https://services.arcgis.com/Mh1AYiEF22sva4s8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Purdue University

`government.usgis_purdue_univers_services.list` · `GET /services` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_purdue_univers_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Purdue Arboretum Plants (Purdue University)

`government.usgis_purdue_univers_top1.get` · `GET /services/Public_Purdue_Arboretum_Plants/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Public Maps of the Purdue Arboretum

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
  "action": "government.usgis_purdue_univers_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Campus Landscape Features (Purdue University)

`government.usgis_purdue_univers_top2.get` · `GET /services/CampusLandscapeFeatures_Public/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Campus Landscape Features - Public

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
  "action": "government.usgis_purdue_univers_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Trees (Purdue University)

`government.usgis_purdue_univers_top3.get` · `GET /services/Trees_public_3d45a5304f7a421bac5a5a77e8f8ddff/FeatureServer/0/query` · passed 3/3 live tests, ~342 ms

Trees - Public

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
  "action": "government.usgis_purdue_univers_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Purdue University

`government.usgis_purdue_univers_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Purdue_Arboretum_Plants"` |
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
  "action": "government.usgis_purdue_univers_rows.get",
  "inputs": {
    "service": "Public_Purdue_Arboretum_Plants",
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


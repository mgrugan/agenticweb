# EEA GIS

Public records and map data published by EEA GIS in the United States: Breaking Leaf Buds WFL1, Leaves WFL1, Colored Leaves WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/40CMVGZPtmu7aNof/arcgis/rest/services
- **API:** https://services.arcgis.com/40CMVGZPtmu7aNof/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EEA GIS

`government.usgis_eea_gis_40cmvg_services.list` · `GET /services` · passed 3/3 live tests, ~1490 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eea_gis_40cmvg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Breaking Leaf Buds WFL1 (EEA GIS)

`government.usgis_eea_gis_40cmvg_top1.get` · `GET /services/Breaking_Leaf_Buds_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

NPN data for breaking leaf buds on the Northern red oak in Massachusetts 2010-2021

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
  "action": "government.usgis_eea_gis_40cmvg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Leaves WFL1 (EEA GIS)

`government.usgis_eea_gis_40cmvg_top2.get` · `GET /services/Leaves_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

NPN data for leaves on the Northern red oak in Massachusetts 2010-2021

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
  "action": "government.usgis_eea_gis_40cmvg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Colored Leaves WFL1 (EEA GIS)

`government.usgis_eea_gis_40cmvg_top3.get` · `GET /services/Colored_Leaves_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

NPN data for colored leaves on the Northern red oak in Massachusetts 2010-2021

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
  "action": "government.usgis_eea_gis_40cmvg_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EEA GIS

`government.usgis_eea_gis_40cmvg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Breaking_Leaf_Buds_WFL1"` |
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
  "action": "government.usgis_eea_gis_40cmvg_rows.get",
  "inputs": {
    "service": "Breaking_Leaf_Buds_WFL1",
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


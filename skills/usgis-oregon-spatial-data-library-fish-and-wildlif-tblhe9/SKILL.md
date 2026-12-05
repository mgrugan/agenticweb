# Oregon Spatial Data Library - Fish and Wildlife Service

Public records and map data published by Oregon Spatial Data Library - Fish and Wildlife Service in the United States: Oregon Public Lands, Nehalem 6th Field HUC Joins WFL1, White Oak Storymap.

- **Category:** government
- **Website:** https://services8.arcgis.com/tblHe99qQFMcNzpC/arcgis/rest/services
- **API:** https://services8.arcgis.com/tblHe99qQFMcNzpC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Spatial Data Library - Fish an…

`government.usgis_oregon_spatial_services.list` · `GET /services` · passed 3/3 live tests, ~2800 ms

List the map data services published by Oregon Spatial Data Library - Fish and Wildlife Service

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oregon_spatial_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon Public Lands (Oregon Spatial Data Library - Fish and Wildlife Service)

`government.usgis_oregon_spatial_top1.get` · `GET /services/Oregon_Public_Lands/FeatureServer/0/query` · passed 3/3 live tests, ~554 ms

Oregon Public Lands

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
  "action": "government.usgis_oregon_spatial_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nehalem 6th Field HUC Joins WFL1 (Oregon Spatial Data Library - Fish and Wild…

`government.usgis_oregon_spatial_top2.get` · `GET /services/Nehalem_6th_Field_HUC_Joins_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

A summary of data used in the Upper Nehalem Watershed Council's efforts towards enacting the SAP for Coho Salmon. Data is broken down into the 6th field level to assist in targeting high need areas.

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
  "action": "government.usgis_oregon_spatial_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### White Oak Storymap (Oregon Spatial Data Library - Fish and Wildlife Service)

`government.usgis_oregon_spatial_top3.get` · `GET /services/White_Oak_Storymap/FeatureServer/16/query` · passed 3/3 live tests, ~69 ms

White Oak Storymap, published by Oregon Spatial Data Library - Fish and Wildlife Service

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
  "action": "government.usgis_oregon_spatial_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Spatial Data Library - Fish …

`government.usgis_oregon_spatial_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~649 ms

Get rows from any data layer published by Oregon Spatial Data Library - Fish and Wildlife Service

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Oregon_Public_Lands"` |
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
  "action": "government.usgis_oregon_spatial_rows.get",
  "inputs": {
    "service": "Oregon_Public_Lands",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


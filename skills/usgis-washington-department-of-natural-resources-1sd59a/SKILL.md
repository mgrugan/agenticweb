# Washington Department of Natural Resources

Public records and map data published by Washington Department of Natural Resources in the United States: Bull Kelp Suitability Map for Web App WFL1, Regulatory Layers Puget Sound Only, Bull Kelp Extent 1994 2000 WADNR ShoreZone.

- **Category:** government
- **Website:** https://services5.arcgis.com/1sD59aCpNU8aBV2p/arcgis/rest/services
- **API:** https://services5.arcgis.com/1sD59aCpNU8aBV2p/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Department of Natural Reso…

`government.usgis_washington_dep_services.list` · `GET /services` · passed 3/3 live tests, ~176 ms

List the map data services published by Washington Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bull Kelp Suitability Map for Web App WFL1 (Washington Department of Natural …

`government.usgis_washington_dep_top1.get` · `GET /services/Bull_Kelp_Suitability_Map_for_Web_App_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Suitability Model output and input layers for visualizing in web application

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
  "action": "government.usgis_washington_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regulatory Layers Puget Sound Only (Washington Department of Natural Resources)

`government.usgis_washington_dep_top2.get` · `GET /services/Regulatory_Layers_Puget_Sound_Only/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Avery's Union layer clipped to Puget Sound extent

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
  "action": "government.usgis_washington_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bull Kelp Extent 1994 2000 WADNR ShoreZone (Washington Department of Natural …

`government.usgis_washington_dep_top3.get` · `GET /services/Bull_Kelp_Extent_1994_2000__WADNR_ShoreZone_/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

The Washington State ShoreZone Inventory can be used to better understand and manage Washington's coastal ecosystems. The inventory is useful for identifying the location of sensitive resources, for characterizing the distribution of habitats, and for identifying rare features. For example, maps of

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
  "action": "government.usgis_washington_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington Department of Natural Re…

`government.usgis_washington_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Washington Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Bull_Kelp_Suitability_Map_for_Web_App_WFL1"` |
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
  "action": "government.usgis_washington_dep_rows.get",
  "inputs": {
    "service": "Bull_Kelp_Suitability_Map_for_Web_App_WFL1",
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


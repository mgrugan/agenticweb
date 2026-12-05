# Washington State Department of Ecology

Public records and map data published by Washington State Department of Ecology in the United States: Hydrography - NHD Flowlines, Wetland Mapping Inventory Webmap WFL1, WW2050FS.

- **Category:** government
- **Website:** https://services.arcgis.com/6lCKYNJLvwTXqrmp/arcgis/rest/services
- **API:** https://services.arcgis.com/6lCKYNJLvwTXqrmp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Ecology

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~647 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hydrography - NHD Flowlines (Washington State Department of Ecology)

`government.usgis_washington_sta_top1.get` · `GET /services/NHD/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

NHD Flowline is the fundamental flow network consisting predominantly of stream/river and artificial path vector features. It represents the spatial geometry, carries the attributes, and contains linear referencing measures for locating features or “events” on the network. Additional NHD Flowline fe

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetland Mapping Inventory Webmap WFL1 (Washington State Department of Ecology)

`government.usgis_washington_sta_top2.get` · `GET /services/Wetland_Mapping_Inventory_Webmap_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~151 ms

A map of participants in the wetland mapping inventory survey, and the extent of their wetland mapping involvement.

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
  "action": "government.usgis_washington_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WW2050FS (Washington State Department of Ecology)

`government.usgis_washington_sta_top3.get` · `GET /services/WW2050FS/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Feature service created for use by the Walla Walla 2050 planning coordinators.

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
  "action": "government.usgis_washington_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Department of Ecology

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NHD"` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "NHD",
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


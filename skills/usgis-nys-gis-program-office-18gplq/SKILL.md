# NYS GIS Program Office

Public records and map data published by NYS GIS Program Office in the United States: Lower Esopus Creek Stream Management Segments Reaches WFL1, Criticality Map, High Resolution Waterbodies.

- **Category:** government
- **Website:** https://services2.arcgis.com/18GPlQz4EhvHT4ph/arcgis/rest/services
- **API:** https://services2.arcgis.com/18GPlQz4EhvHT4ph/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS GIS Program Office

`government.usgis_nys_gis_progra_services.list` · `GET /services` · passed 3/3 live tests, ~478 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_gis_progra_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lower Esopus Creek Stream Management Segments Reaches WFL1 (NYS GIS Program O…

`government.usgis_nys_gis_progra_top1.get` · `GET /services/Lower_Esopus_Creek__Stream_Management_Segments___Reaches_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~173 ms

A Lower Esopus Creek web map containing stream feature data and management segments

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
  "action": "government.usgis_nys_gis_progra_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Criticality Map (NYS GIS Program Office)

`government.usgis_nys_gis_progra_top2.get` · `GET /services/Criticality_Map/FeatureServer/4/query` · passed 3/3 live tests, ~102 ms

Criticality Map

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
  "action": "government.usgis_nys_gis_progra_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### High Resolution Waterbodies (NYS GIS Program Office)

`government.usgis_nys_gis_progra_top3.get` · `GET /services/High_Resolution_Waterbodies/FeatureServer/0/query` · passed 3/3 live tests, ~155 ms

Area Hydrography dataset for Ulster County, NY representing all lakes, ponds, reservoirs, estuaries, and other water features such as rivers wider than 5m across, very large dam areas (including spillway and weir), foreshore, and some large rapids.. All area features combined into this singular dat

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
  "action": "government.usgis_nys_gis_progra_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS GIS Program Office

`government.usgis_nys_gis_progra_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lower_Esopus_Creek__Stream_Management_Segments___Reaches_WFL1"` |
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
  "action": "government.usgis_nys_gis_progra_rows.get",
  "inputs": {
    "service": "Lower_Esopus_Creek__Stream_Management_Segments___Reaches_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.


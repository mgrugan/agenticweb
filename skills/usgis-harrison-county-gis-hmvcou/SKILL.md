# Harrison County GIS

Public records and map data published by Harrison County GIS in the United States: HarrisonMS PSALayers, Katrina Map WFL1, Evacuation Zones.

- **Category:** government
- **Website:** https://services1.arcgis.com/HMvCOUg20YqJBIY9/arcgis/rest/services
- **API:** https://services1.arcgis.com/HMvCOUg20YqJBIY9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Harrison County GIS

`government.usgis_harrison_count_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_harrison_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HarrisonMS PSALayers (Harrison County GIS)

`government.usgis_harrison_count_top1.get` · `GET /services/HarrisonMS_PSALayers/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Harrison County, MS - PSA layers.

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
  "action": "government.usgis_harrison_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Katrina Map WFL1 (Harrison County GIS)

`government.usgis_harrison_count_top2.get` · `GET /services/Katrina_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Katrina Map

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
  "action": "government.usgis_harrison_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Zones (Harrison County GIS)

`government.usgis_harrison_count_top3.get` · `GET /services/Evacuation_Zones/FeatureServer/4/query` · passed 3/3 live tests, ~162 ms

Hurricane evacuation zones for Harrison County, Mississippi. These replace the previous evacuation zones created in 2011.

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
  "action": "government.usgis_harrison_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Harrison County GIS

`government.usgis_harrison_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HarrisonMS_PSALayers"` |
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
  "action": "government.usgis_harrison_count_rows.get",
  "inputs": {
    "service": "HarrisonMS_PSALayers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.


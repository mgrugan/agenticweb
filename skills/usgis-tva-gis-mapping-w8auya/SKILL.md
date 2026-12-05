# TVA GIS & Mapping

Public records and map data published by TVA GIS & Mapping in the United States: TVA Dams Hosted, Tellico RLMP, TVA Undeveloped Land Hosted.

- **Category:** government
- **Website:** https://services.arcgis.com/w8auYAijfGK1Mydj/arcgis/rest/services
- **API:** https://services.arcgis.com/w8auYAijfGK1Mydj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by TVA GIS & Mapping

`government.usgis_tva_gis_mappin_services.list` · `GET /services` · passed 3/3 live tests, ~508 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tva_gis_mappin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TVA Dams Hosted (TVA GIS & Mapping)

`government.usgis_tva_gis_mappin_top1.get` · `GET /services/TVA_Dams/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

TVA Dams with Driving Directions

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
  "action": "government.usgis_tva_gis_mappin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tellico RLMP (TVA GIS & Mapping)

`government.usgis_tva_gis_mappin_top2.get` · `GET /services/Tellico_RLMP/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Reservoir Land Management Plans (RLMPs) effectively guide land use approvals, private water use facility permitting, and resource management decisions on TVA-managed public land. Tellico RLMP was approved by the TVA Board of Directors in August 2000.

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
  "action": "government.usgis_tva_gis_mappin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TVA Undeveloped Land Hosted (TVA GIS & Mapping)

`government.usgis_tva_gis_mappin_top3.get` · `GET /services/TVA_Undeveloped_Land_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

TVA Undeveloped Recreation Lands Map Service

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
  "action": "government.usgis_tva_gis_mappin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by TVA GIS & Mapping

`government.usgis_tva_gis_mappin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TVA_Dams"` |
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
  "action": "government.usgis_tva_gis_mappin_rows.get",
  "inputs": {
    "service": "TVA_Dams",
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


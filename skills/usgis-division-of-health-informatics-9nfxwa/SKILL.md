# Division of Health Informatics

Public records and map data published by Division of Health Informatics in the United States: Summarized Data Layers WFL1, Tracts Reference Map WFL1, Carceral State Data.

- **Category:** government
- **Website:** https://services3.arcgis.com/9nfxWATFamVUTTGb/arcgis/rest/services
- **API:** https://services3.arcgis.com/9nfxWATFamVUTTGb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Division of Health Informatics

`government.usgis_division_of_he_services.list` · `GET /services` · passed 3/3 live tests, ~3154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_division_of_he_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Summarized Data Layers WFL1 (Division of Health Informatics)

`government.usgis_division_of_he_top1.get` · `GET /services/Summarized_Data_Layers_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~277 ms

Summarized Data Layers WFL1, published by Division of Health Informatics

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
  "action": "government.usgis_division_of_he_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tracts Reference Map WFL1 (Division of Health Informatics)

`government.usgis_division_of_he_top2.get` · `GET /services/Tracts_Reference_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

Tracts Reference Map WFL1, published by Division of Health Informatics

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
  "action": "government.usgis_division_of_he_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Carceral State Data (Division of Health Informatics)

`government.usgis_division_of_he_top3.get` · `GET /services/Incidents_19124/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

All Crime and Socioeconomic Data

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
  "action": "government.usgis_division_of_he_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Division of Health Informatics

`government.usgis_division_of_he_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Summarized_Data_Layers_WFL1"` |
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
  "action": "government.usgis_division_of_he_rows.get",
  "inputs": {
    "service": "Summarized_Data_Layers_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


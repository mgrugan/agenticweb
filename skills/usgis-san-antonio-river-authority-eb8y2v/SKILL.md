# San Antonio River Authority

Public records and map data published by San Antonio River Authority in the United States: Draft Floodplain, Draft Floodplain Lower San Antonio River, TCEQ AU Impairments 2020.

- **Category:** government
- **Website:** https://services2.arcgis.com/Eb8y2VjBgkqbQJwk/arcgis/rest/services
- **API:** https://services2.arcgis.com/Eb8y2VjBgkqbQJwk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Antonio River Authority

`government.usgis_san_antonio_ri_services.list` · `GET /services` · passed 3/3 live tests, ~313 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_antonio_ri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Draft Floodplain (San Antonio River Authority)

`government.usgis_san_antonio_ri_top1.get` · `GET /services/Draft_Floodplain/FeatureServer/1/query` · passed 3/3 live tests, ~150 ms

Draft floodplain layer for the public usage of the "Draft Floodplain Viewer" Application. Data was provided by the Engineering Department.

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
  "action": "government.usgis_san_antonio_ri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Draft Floodplain Lower San Antonio River (San Antonio River Authority)

`government.usgis_san_antonio_ri_top2.get` · `GET /services/Lower_San_Antonio_River/FeatureServer/6/query` · passed 3/3 live tests, ~156 ms

Draft floodplain layer of the Lower San Antonio for the public usage of the "Draft Floodplain Viewer" Application. Data was provided by the Engineering Department.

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
  "action": "government.usgis_san_antonio_ri_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TCEQ AU Impairments 2020 (San Antonio River Authority)

`government.usgis_san_antonio_ri_top3.get` · `GET /services/tceq_impairments_per_use_2020/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

TCEQ 2020 Integrated Report impairments and concerns per Use in the San Antonio River Basin. Intended for use at the San Antonio River Authority and within the River Authority’s Water Quality Viewer on ArcGIS Online.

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
  "action": "government.usgis_san_antonio_ri_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Antonio River Authority

`government.usgis_san_antonio_ri_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Draft_Floodplain"` |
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
  "action": "government.usgis_san_antonio_ri_rows.get",
  "inputs": {
    "service": "Draft_Floodplain",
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


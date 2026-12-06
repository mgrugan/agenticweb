# Utah State Tax Commission and UGRC

Public records and map data published by Utah State Tax Commission and UGRC in the United States: missing counties, missing counties f, TaxEntities2024 pids only.

- **Category:** government
- **Website:** https://services7.arcgis.com/Xf8ajQakBYWLHVD1/arcgis/rest/services
- **API:** https://services7.arcgis.com/Xf8ajQakBYWLHVD1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Utah State Tax Commission and UGRC

`government.usgis_utah_state_tax_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_utah_state_tax_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Missing counties (Utah State Tax Commission and UGRC)

`government.usgis_utah_state_tax_top1.get` · `GET /services/missing_counties/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

This data set represents county boundaries.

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
  "action": "government.usgis_utah_state_tax_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Missing counties f (Utah State Tax Commission and UGRC)

`government.usgis_utah_state_tax_top2.get` · `GET /services/missing_counties_f/FeatureServer/22/query` · passed 3/3 live tests, ~131 ms

This data set represents county boundaries.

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
  "action": "government.usgis_utah_state_tax_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TaxEntities2024 pids only (Utah State Tax Commission and UGRC)

`government.usgis_utah_state_tax_top3.get` · `GET /services/TaxEntities2024_pids_only/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

These data were created for display and analysis of Utah tax entities for the 2024 year.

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
  "action": "government.usgis_utah_state_tax_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Utah State Tax Commission and UGRC

`government.usgis_utah_state_tax_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~11 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"missing_counties"` |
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
  "action": "government.usgis_utah_state_tax_rows.get",
  "inputs": {
    "service": "missing_counties",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.


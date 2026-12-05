# USGS and USDA - NRCS

Public records and map data published by USGS and USDA - NRCS in the United States: Tax Districts, Voting Districts, PLSS.

- **Category:** government
- **Website:** https://services1.arcgis.com/Ur3TPhgM56qvxaar/arcgis/rest/services
- **API:** https://services1.arcgis.com/Ur3TPhgM56qvxaar/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS and USDA - NRCS

`government.usgis_usgs_and_usda_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_and_usda_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Districts (USGS and USDA - NRCS)

`government.usgis_usgs_and_usda_top1.get` · `GET /services/Tax_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Tax Districts, published by USGS and USDA - NRCS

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
  "action": "government.usgis_usgs_and_usda_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voting Districts (USGS and USDA - NRCS)

`government.usgis_usgs_and_usda_top2.get` · `GET /services/Voting_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Voting districts within Jefferson County County including county council, state representatives, senate, US congressional districts, and political townships.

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
  "action": "government.usgis_usgs_and_usda_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS (USGS and USDA - NRCS)

`government.usgis_usgs_and_usda_top3.get` · `GET /services/PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

This is the Public Land Survey System (PLSS) data that has been updated to the most accurately available data by SAM CO and the 2019 Quality Control Project. Includes control points, sections broke down into quarter sections, and land survey grants.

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
  "action": "government.usgis_usgs_and_usda_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USGS and USDA - NRCS

`government.usgis_usgs_and_usda_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tax_Districts"` |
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
  "action": "government.usgis_usgs_and_usda_rows.get",
  "inputs": {
    "service": "Tax_Districts",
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


# RIDOH CHDA GIS and the U.S. Census Bureau American Community Survey.

Public records and map data published by RIDOH CHDA GIS and the U.S. Census Bureau American Community Survey. in the United States: Rhode Island Municipalities, VaccinationSitesMaster1 WFL1, U.S. CENSUS TRACTS 2020 (for Data Joins).

- **Category:** government
- **Website:** https://services1.arcgis.com/dkWT1XL4nglP5MLP/arcgis/rest/services
- **API:** https://services1.arcgis.com/dkWT1XL4nglP5MLP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by RIDOH CHDA GIS and the U.S. Census Bu…

`government.usgis_ridoh_chda_gis_services.list` · `GET /services` · passed 3/3 live tests, ~503 ms

List the map data services published by RIDOH CHDA GIS and the U.S. Census Bureau American Community Survey.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ridoh_chda_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Rhode Island Municipalities (RIDOH CHDA GIS and the U.S. Census Bureau Americ…

`government.usgis_ridoh_chda_gis_top1.get` · `GET /services/Municipality/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Updated Every 10 Years. Last Updated 2020.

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
  "action": "government.usgis_ridoh_chda_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VaccinationSitesMaster1 WFL1 (RIDOH CHDA GIS and the U.S. Census Bureau Ameri…

`government.usgis_ridoh_chda_gis_top2.get` · `GET /services/VaccinationSitesMaster1_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

This feature service feeds both the vaccination site locator and basic viewer application. Point Layer: VaccinationSites03122021 Last Updated: 5/11/2021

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
  "action": "government.usgis_ridoh_chda_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### U.S. CENSUS TRACTS 2020 (for Data Joins) (RIDOH CHDA GIS and the U.S. Census …

`government.usgis_ridoh_chda_gis_top3.get` · `GET /services/TRACT_20_CONNECTx/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Next Format/Schema Review: July, 2025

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
  "action": "government.usgis_ridoh_chda_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by RIDOH CHDA GIS and the U.S. Census …

`government.usgis_ridoh_chda_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

Get rows from any data layer published by RIDOH CHDA GIS and the U.S. Census Bureau American Community Survey.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Municipality"` |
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
  "action": "government.usgis_ridoh_chda_gis_rows.get",
  "inputs": {
    "service": "Municipality",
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


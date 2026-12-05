# Ohio Department of Agriculture

Public records and map data published by Ohio Department of Agriculture in the United States: Regional Texas Bioenergy Resource Assessment WFL1, EPA Foodwastes, Biomass from CAFOs.

- **Category:** government
- **Website:** https://services8.arcgis.com/LNivDD9OPBgqmEKV/arcgis/rest/services
- **API:** https://services8.arcgis.com/LNivDD9OPBgqmEKV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ohio Department of Agriculture

`government.usgis_ohio_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ohio_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Regional Texas Bioenergy Resource Assessment WFL1 (Ohio Department of Agricul…

`government.usgis_ohio_departmen_top1.get` · `GET /services/Regional_Texas_Bioenergy_Resource_Assessment_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~73 ms

This geospatial database was prepared by the ATIP Foundation (R.Brenner) under USDA REAP Technical Assistance Grant to promote USDA's Rural Energy for America Program. It contains bioenergy resource assessments within areas defined by Council of Government regions. Bioenergy resources include animal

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
  "action": "government.usgis_ohio_departmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EPA Foodwastes (Ohio Department of Agriculture)

`government.usgis_ohio_departmen_top2.get` · `GET /services/EPA_Foodwastes/FeatureServer/1/query` · passed 3/3 live tests, ~88 ms

This layer identifies what EPA refers to as " Excess Food Opportunities Map" developed ... to support nationwide diversion of excess food from landfills. The...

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
  "action": "government.usgis_ohio_departmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Biomass from CAFOs (Ohio Department of Agriculture)

`government.usgis_ohio_departmen_top3.get` · `GET /services/Biomass_from_CAFOs/FeatureServer/1/query` · passed 3/3 live tests, ~100 ms

ATIP Foundation, OH Dept. Agr. 2018 data. Animal production and wastes.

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
  "action": "government.usgis_ohio_departmen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ohio Department of Agriculture

`government.usgis_ohio_departmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~1246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Regional_Texas_Bioenergy_Resource_Assessment_WFL1"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_ohio_departmen_rows.get",
  "inputs": {
    "service": "Regional_Texas_Bioenergy_Resource_Assessment_WFL1",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


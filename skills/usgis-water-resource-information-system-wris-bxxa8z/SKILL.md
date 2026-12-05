# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: FranklinCountyZoning WFL1, WaterRateStatistics, SewerRateStatistics.

- **Category:** government
- **Website:** https://services2.arcgis.com/BxXA8zJZUU4360ND/arcgis/rest/services
- **API:** https://services2.arcgis.com/BxXA8zJZUU4360ND/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_water_resource_services.list` · `GET /services` · passed 3/3 live tests, ~352 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_water_resource_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FranklinCountyZoning WFL1 (Water Resource Information System (WRIS))

`government.usgis_water_resource_top1.get` · `GET /services/FranklinCountyZoning_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Franklin County, KY Planning and Zoning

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
  "action": "government.usgis_water_resource_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WaterRateStatistics (Water Resource Information System (WRIS))

`government.usgis_water_resource_top2.get` · `GET /services/WaterRateStatistics/FeatureServer/9/query` · passed 3/3 live tests, ~147 ms

Please note that the areas for each water system shown are not exact or defining boundaries. They are rough outlines of the current service area for systems. Some systems overlap with one another. The purpose of this feature class is to illustrate the location of water systems in the Bluegrass ADD r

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
  "action": "government.usgis_water_resource_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SewerRateStatistics (Water Resource Information System (WRIS))

`government.usgis_water_resource_top3.get` · `GET /services/SewerRateStatistics/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

The purpose of this feature class is to illustrate the location of wastewater assessment areas in each public wastewater system in the Commonwealth of Kentucky as collected by Kentucky’s Area Development Districts. The locations of wastewater assessment areas, along with the basic attribute data con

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
  "action": "government.usgis_water_resource_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Water Resource Information System (…

`government.usgis_water_resource_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Water Resource Information System (WRIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FranklinCountyZoning_WFL1"` |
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
  "action": "government.usgis_water_resource_rows.get",
  "inputs": {
    "service": "FranklinCountyZoning_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.


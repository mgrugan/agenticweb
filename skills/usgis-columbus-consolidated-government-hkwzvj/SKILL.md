# Columbus Consolidated Government

Public records and map data published by Columbus Consolidated Government in the United States: CCG Emergency Event Map, AED Units, Opportunity Zone Phase 1.

- **Category:** government
- **Website:** https://services2.arcgis.com/hKwZvjnqryeqGRIt/arcgis/rest/services
- **API:** https://services2.arcgis.com/hKwZvjnqryeqGRIt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Columbus Consolidated Government

`government.usgis_columbus_conso_services.list` · `GET /services` · passed 3/3 live tests, ~1914 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_columbus_conso_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CCG Emergency Event Map (Columbus Consolidated Government)

`government.usgis_columbus_conso_top1.get` · `GET /services/CCG_Emergency_Incidents/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

Hosted feature layer used to collect, manage, and track emergency incidents through ArcGIS Field Maps and the CCG Emergency Event Map dashboards.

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
  "action": "government.usgis_columbus_conso_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AED Units (Columbus Consolidated Government)

`government.usgis_columbus_conso_top2.get` · `GET /services/AED_Units/FeatureServer/13/query` · passed 3/3 live tests, ~119 ms

AED Units for the city of Columbus, Georgia. This includes AED units in our city building, parks, and right of ways, that were installed by the CCG.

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
  "action": "government.usgis_columbus_conso_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Columbus Consolidated Government

`government.usgis_columbus_conso_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CCG_Emergency_Incidents"` |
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
  "action": "government.usgis_columbus_conso_rows.get",
  "inputs": {
    "service": "CCG_Emergency_Incidents",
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

## Not used

- `/services/Opportunity_Zone_Phase_1_/FeatureServer/0/query`: failed live test: site returned an error


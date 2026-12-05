# Office of Planning & Sustainability & Logistics

Public records and map data published by Office of Planning & Sustainability & Logistics in the United States: PSU Buildings, Facilities, PSU Dev Map 1952 2020 WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/rBep7YfI01q5K25E/arcgis/rest/services
- **API:** https://services3.arcgis.com/rBep7YfI01q5K25E/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of Planning & Sustainability &…

`government.usgis_office_of_plan_services.list` · `GET /services` · passed 3/3 live tests, ~404 ms

List the map data services published by Office of Planning & Sustainability & Logistics

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_plan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PSU Buildings (Office of Planning & Sustainability & Logistics)

`government.usgis_office_of_plan_top1.get` · `GET /services/PSU_Buildingssss/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

The campus building footprints was created with ArcGIS 10.1 using CAD data provided by PSU Facilities and Property Management by the Geography Department (2013). Further maintenance of the building file is provided by the Campus Planning on an ongoing monthly basis to include a variety of changes,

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
  "action": "government.usgis_office_of_plan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Facilities (Office of Planning & Sustainability & Logistics)

`government.usgis_office_of_plan_top2.get` · `GET /services/Facilities/FeatureServer/1352/query` · passed 3/3 live tests, ~96 ms

The campus building footprints was created with ArcGIS using CAD data provided by PSU Facilities and Property Management by the Geography Department (2013). Further maintenance of the building file is provided by the Campus Planning on an ongoing monthly basis to include a variety of changes, such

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
  "action": "government.usgis_office_of_plan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PSU Dev Map 1952 2020 WFL1 (Office of Planning & Sustainability & Logistics)

`government.usgis_office_of_plan_top3.get` · `GET /services/PSU_Dev_Map_1952_2020_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~750 ms

PSU Dev Map 1952 2020 WFL1, published by Office of Planning & Sustainability & Logistics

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
  "action": "government.usgis_office_of_plan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of Planning & Sustainability…

`government.usgis_office_of_plan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by Office of Planning & Sustainability & Logistics

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PSU_Buildingssss"` |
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
  "action": "government.usgis_office_of_plan_rows.get",
  "inputs": {
    "service": "PSU_Buildingssss",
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


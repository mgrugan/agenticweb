# Natural Resources Conservation Service

Public records and map data published by Natural Resources Conservation Service in the United States: Hobbs Soil Map WFL1, Geological Points of Pigeon Roost Trail, Surveryed Areas WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/wRNfVvP4PMtNGv9N/arcgis/rest/services
- **API:** https://services1.arcgis.com/wRNfVvP4PMtNGv9N/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Natural Resources Conservation Service

`government.usgis_natural_resour_services.list` · `GET /services` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_natural_resour_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hobbs Soil Map WFL1 (Natural Resources Conservation Service)

`government.usgis_natural_resour_top1.get` · `GET /services/Hobbs_Soil_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~186 ms

Hobbs Soil Map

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
  "action": "government.usgis_natural_resour_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Geological Points of Pigeon Roost Trail (Natural Resources Conservation Service)

`government.usgis_natural_resour_top2.get` · `GET /services/Geological_Points_of_Pigeon_Roost_Trail/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Geological Points of Interest - Spring 2020, field work done by Clayton Bramel on Pigeon Roost Trail at Hobbs State Park, Environmental Geology EMPACTS Project, Instructor Paul Lowrey, Northwest Arkansas Community College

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
  "action": "government.usgis_natural_resour_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Natural Resources Conservation Service

`government.usgis_natural_resour_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hobbs_Soil_Map_WFL1"` |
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
  "action": "government.usgis_natural_resour_rows.get",
  "inputs": {
    "service": "Hobbs_Soil_Map_WFL1",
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

## Not used

- `/services/Surveryed_Areas_WFL1/FeatureServer/0/query`: failed live test: site returned an error


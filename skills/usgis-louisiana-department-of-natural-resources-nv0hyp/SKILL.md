# Louisiana Department of Natural Resources

Public records and map data published by Louisiana Department of Natural Resources in the United States: Maine Archaeological Sites F, Penobscot Path Finder WFL1, Louisiana State Road Diet Screening Map v3 WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/nV0HyP5uKL48nAKr/arcgis/rest/services
- **API:** https://services3.arcgis.com/nV0HyP5uKL48nAKr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Louisiana Department of Natural Resou…

`government.usgis_louisiana_depa_services.list` · `GET /services` · passed 3/3 live tests, ~1806 ms

List the map data services published by Louisiana Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_louisiana_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Penobscot Path Finder WFL1 (Louisiana Department of Natural Resources)

`government.usgis_louisiana_depa_top2.get` · `GET /services/Penobscot_Path_Finder_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~90 ms

A middle school lesson plan designed to teach participants about the path of water through the Penobscot Watershed.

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
  "action": "government.usgis_louisiana_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Louisiana State Road Diet Screening Map v3 WFL1 (Louisiana Department of Natu…

`government.usgis_louisiana_depa_top3.get` · `GET /services/Louisiana_State_Road_Diet_Screening_Map_v3_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~94 ms

This web map displays the results of a statewide lane reconfiguration screening analysis for Louisiana roadways. It supports the identification of candidate road segments suitable for road diet treatments based on spatial and traffic criteria. Reconfiguration opportunities include gaining space for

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
  "action": "government.usgis_louisiana_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Maine_Archaeological_Sites_F/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


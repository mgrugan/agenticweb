# Saguaro National Park

Public records and map data published by Saguaro National Park in the United States: Habitat Boundary WFL1, Beaver Suitability Arizona WFL1, NYC Zoning Map 2022.

- **Category:** government
- **Website:** https://services6.arcgis.com/a523XM128lX5Nsff/arcgis/rest/services
- **API:** https://services6.arcgis.com/a523XM128lX5Nsff/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Saguaro National Park

`government.usgis_saguaro_nation_services.list` · `GET /services` · passed 3/3 live tests, ~1691 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_saguaro_nation_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Beaver Suitability Arizona WFL1 (Saguaro National Park)

`government.usgis_saguaro_nation_top2.get` · `GET /services/Beaver_Suitability_Arizona_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Beaver habitat suitability index, Arizona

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
  "action": "government.usgis_saguaro_nation_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Habitat_Boundary_WFL1/FeatureServer/0/query`: failed live test: site returned an error
- `/services/NYC_Zoning_Map_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


# Arizona Department of Water Resources

Public records and map data published by Arizona Department of Water Resources in the United States: Arizona Wells, Montgomery County Ohio UAS Incidents 2022 2026 WFL1, HydroLithological Map WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/u2lwe9zFvnPuAwZs/arcgis/rest/services
- **API:** https://services.arcgis.com/u2lwe9zFvnPuAwZs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Department of Water Resources

`government.usgis_arizona_depart_services.list` · `GET /services` · passed 3/3 live tests, ~2660 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montgomery County Ohio UAS Incidents 2022 2026 WFL1 (Arizona Department of Wa…

`government.usgis_arizona_depart_top2.get` · `GET /services/Montgomery_County_Ohio_UAS_Incidents_2022_2026_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~144 ms

Montgomery County Ohio UAS Incidents 2022 2026 WFL1, published by Arizona Department of Water Resources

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
  "action": "government.usgis_arizona_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HydroLithological Map WFL1 (Arizona Department of Water Resources)

`government.usgis_arizona_depart_top3.get` · `GET /services/HydroLithological_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Preliminary Hydrolithological Map for Arizona Tri-University Recharge Project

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
  "action": "government.usgis_arizona_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Arizona_Wells/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


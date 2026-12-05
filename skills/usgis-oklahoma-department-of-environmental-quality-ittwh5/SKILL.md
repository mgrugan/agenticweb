# Oklahoma Department of Environmental Quality

Public records and map data published by Oklahoma Department of Environmental Quality in the United States: ES Territory Assignments, Map WFL1, WilcoxMap.

- **Category:** government
- **Website:** https://services1.arcgis.com/ITtWh5MaoQucXt9D/arcgis/rest/services
- **API:** https://services1.arcgis.com/ITtWh5MaoQucXt9D/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Department of Environmental …

`government.usgis_oklahoma_depar_services.list` · `GET /services` · passed 3/3 live tests, ~266 ms

List the map data services published by Oklahoma Department of Environmental Quality

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oklahoma_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Map WFL1 (Oklahoma Department of Environmental Quality)

`government.usgis_oklahoma_depar_top2.get` · `GET /services/Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

Status of Oklahoma Oil Refineries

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
  "action": "government.usgis_oklahoma_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WilcoxMap (Oklahoma Department of Environmental Quality)

`government.usgis_oklahoma_depar_top3.get` · `GET /services/WilcoxMap/FeatureServer/1/query` · passed 3/3 live tests, ~92 ms

Map of site features of the Wilcox Oil Company Superfund site in Bristow, OK.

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
  "action": "government.usgis_oklahoma_depar_top3.get",
  "inputs": {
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

- `/services/ES_Territory_Assignments/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


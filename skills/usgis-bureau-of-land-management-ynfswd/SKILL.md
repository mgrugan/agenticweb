# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: CalDesertMonuments, S2S Recreation, S2S TWCPreserves.

- **Category:** government
- **Website:** https://services1.arcgis.com/ynfSwD4FCM8EgtT5/arcgis/rest/services
- **API:** https://services1.arcgis.com/ynfSwD4FCM8EgtT5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### S2S Recreation (Bureau of Land Management)

`government.usgis_bureau_of_land_top2.get` · `GET /services/S2S_Recreation/FeatureServer/0/query` · passed 3/3 live tests, ~282 ms

Recreational landmarks in S2S NM.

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
  "action": "government.usgis_bureau_of_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### S2S TWCPreserves (Bureau of Land Management)

`government.usgis_bureau_of_land_top3.get` · `GET /services/S2S_TWCPreserves/FeatureServer/0/query` · passed 3/3 live tests, ~259 ms

TWC Sand to Snow preserve locations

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
  "action": "government.usgis_bureau_of_land_top3.get",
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

- `/services/CalDesertMonuments/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


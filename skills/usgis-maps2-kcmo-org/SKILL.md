# maps2.kcmo.org

Public records and map data published by maps2.kcmo.org in the United States: Kansas City City Limit, Council Districts 2023, Kansas City Council Districts.

- **Category:** government
- **Website:** https://maps2.kcmo.org/kcgis/rest/services
- **API:** https://maps2.kcmo.org/kcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps2.kcmo.org

`government.usgis_maps2_kcmo_services.list` · `GET /services` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps2_kcmo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Kansas City City Limit (maps2.kcmo.org)

`government.usgis_maps2_kcmo_top1.get` · `GET /services/Data_Layers/City_Limit/FeatureServer/0/query` · passed 3/3 live tests, ~424 ms

Kansas City Missouri current city limit. The layer includes a real-time data connection to reflect updates provided directly by city staff.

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
  "action": "government.usgis_maps2_kcmo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Council Districts 2023 (maps2.kcmo.org)

`government.usgis_maps2_kcmo_top2.get` · `GET /services/Data_Layers/Council_Districts_2021/FeatureServer/0/query` · passed 3/3 live tests, ~298 ms

Kansas City Missouri current council district boundaries within the city limit. The layer includes a real-time data connection to reflect updates provided directly by city staff.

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
  "action": "government.usgis_maps2_kcmo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kansas City Council Districts (maps2.kcmo.org)

`government.usgis_maps2_kcmo_top3.get` · `GET /services/Data_Layers/Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

Kansas City Missouri current council districts within the city limit. The layer includes a real-time data connection to reflect updates provided directly by city staff.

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
  "action": "government.usgis_maps2_kcmo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps2.kcmo.org.


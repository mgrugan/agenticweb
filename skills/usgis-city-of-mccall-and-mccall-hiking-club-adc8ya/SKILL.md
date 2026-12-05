# City of McCall and McCall Hiking Club

Public records and map data published by City of McCall and McCall Hiking Club in the United States: HikingClubTrails 2003to2013, Snowmobile Trails IDPR, Trails GreaterMcCall MotorizedvsNonMotorized.

- **Category:** government
- **Website:** https://services1.arcgis.com/ADC8yAk6q5YYgbPJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/ADC8yAk6q5YYgbPJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### HikingClubTrails 2003to2013 (City of McCall and McCall Hiking Club)

`government.usgis_city_of_mccall_top1.get` · `GET /services/HikingClubTrails_2003to2013/FeatureServer/0/query` · passed 3/3 live tests, ~192 ms

Trails hiked by the McCall hiking club between 2003 and 2013.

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
  "action": "government.usgis_city_of_mccall_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Snowmobile Trails IDPR (City of McCall and McCall Hiking Club)

`government.usgis_city_of_mccall_top2.get` · `GET /services/Snowmobile_Trails_IDPR/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Snowmobile trails for the state of Idaho produced by IDPR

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
  "action": "government.usgis_city_of_mccall_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trails GreaterMcCall MotorizedvsNonMotorized (City of McCall and McCall Hikin…

`government.usgis_city_of_mccall_top3.get` · `GET /services/Trails_GreaterMcCall_MotorizedvsNonMotorized/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

Popular trails surrounding beautiful McCall, Idaho.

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
  "action": "government.usgis_city_of_mccall_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of McCall and McCall Hiking Club

`government.usgis_city_of_mccall_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HikingClubTrails_2003to2013"` |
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
  "action": "government.usgis_city_of_mccall_rows.get",
  "inputs": {
    "service": "HikingClubTrails_2003to2013",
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

- `/services`: failed live test: unstable response shape


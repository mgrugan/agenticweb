# Santa Barbara County Clerk-Recorder-Assessor Mapping Department

Public records and map data published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department in the United States: Parcels2020, Alts Trails, JUBA Historic Corridor.

- **Category:** government
- **Website:** https://services5.arcgis.com/gWy3ppy8CxiDTKPQ/arcgis/rest/services
- **API:** https://services5.arcgis.com/gWy3ppy8CxiDTKPQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Barbara County Clerk-Recorder-A…

`government.usgis_santa_barbara_services.list` · `GET /services` · passed 3/3 live tests, ~456 ms

List the map data services published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_barbara_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Alts Trails (Santa Barbara County Clerk-Recorder-Assessor Mapping Department)

`government.usgis_santa_barbara_top2.get` · `GET /services/Mission_Trails_ALTS/FeatureServer/1/query` · passed 3/3 live tests, ~157 ms

Alts Trails, published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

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
  "action": "government.usgis_santa_barbara_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Parcels2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/JUBA_Historic_Corridor/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


# U.S. Bureau of Land Management - New Mexico State Office

Public records and map data published by U.S. Bureau of Land Management - New Mexico State Office in the United States: NM AZ surfmanage, WaterWorkWatersheds, NM AZ USFWS.

- **Category:** government
- **Website:** https://services7.arcgis.com/MREhpbvzcutXWTaa/arcgis/rest/services
- **API:** https://services7.arcgis.com/MREhpbvzcutXWTaa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Bureau of Land Management - New …

`government.usgis_u_s_bureau_of_services.list` · `GET /services` · passed 3/3 live tests, ~317 ms

List the map data services published by U.S. Bureau of Land Management - New Mexico State Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_bureau_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WaterWorkWatersheds (U.S. Bureau of Land Management - New Mexico State Office)

`government.usgis_u_s_bureau_of_top2.get` · `GET /services/WaterWorkWatersheds/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Watersheds in which SIA has done work potentially impacting water.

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
  "action": "government.usgis_u_s_bureau_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/NM_AZ_surfmanage/FeatureServer/0/query`: failed live test: site returned an error
- `/services/NM_AZ_USFWS/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


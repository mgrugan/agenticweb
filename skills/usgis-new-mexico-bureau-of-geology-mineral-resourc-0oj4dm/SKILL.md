# New Mexico Bureau of Geology & Mineral Resources

Public records and map data published by New Mexico Bureau of Geology & Mineral Resources in the United States: Arizona Municipal Boundaries, LandOwnership BLM Dataset, Sonoma Monitoring Considerations WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/0oJ4dmPrVzF2g9ay/arcgis/rest/services
- **API:** https://services.arcgis.com/0oJ4dmPrVzF2g9ay/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Bureau of Geology & Minera…

`government.usgis_new_mexico_bur_services.list` · `GET /services` · passed 3/3 live tests, ~406 ms

List the map data services published by New Mexico Bureau of Geology & Mineral Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_mexico_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sonoma Monitoring Considerations WFL1 (New Mexico Bureau of Geology & Mineral…

`government.usgis_new_mexico_bur_top3.get` · `GET /services/Sonoma_Monitoring_Considerations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~891 ms

In consideration of upcoming monitoring efforts, datasets relating to GW-SW connectivity, GDE health, surface water conditions and well density have been shared on this web map. Information presented here are preliminary and subject to change.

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
  "action": "government.usgis_new_mexico_bur_top3.get",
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

- `/services/Arizona_Municipal_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/LandOwnership_BLM_Dataset/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


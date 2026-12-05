# Washington State Department of Ecology

Public records and map data published by Washington State Department of Ecology in the United States: ExposureRisk Variables, Public Transit Users, AccessibleRoutes.

- **Category:** government
- **Website:** https://services.arcgis.com/E5vyYQKPMX5X3R3H/arcgis/rest/services
- **API:** https://services.arcgis.com/E5vyYQKPMX5X3R3H/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Ecology

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~5665 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AccessibleRoutes (Washington State Department of Ecology)

`government.usgis_washington_sta_top3.get` · `GET /services/AccessibleRoutes/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Accessible Routes Visualization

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
  "action": "government.usgis_washington_sta_top3.get",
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

- `/services/ExposureRisk_Variables/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Public_transit_users/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


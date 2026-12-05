# Santa Barbara County Fire Department

Public records and map data published by Santa Barbara County Fire Department in the United States: Fire History SBC, Foothills CWPP Feature Layers, SBC Battalions.

- **Category:** government
- **Website:** https://services.arcgis.com/12ZpLdNBJek66bmF/arcgis/rest/services
- **API:** https://services.arcgis.com/12ZpLdNBJek66bmF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Barbara County Fire Department

`government.usgis_santa_barbara_services.list` · `GET /services` · passed 3/3 live tests, ~220 ms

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

### Foothills CWPP Feature Layers (Santa Barbara County Fire Department)

`government.usgis_santa_barbara_top2.get` · `GET /services/Foothills_CWPP_Feature_Layers/FeatureServer/12/query` · passed 3/3 live tests, ~100 ms

This layer was published to support the Foothills Community Wildfire Protection Plan Project.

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

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Fire_History_SBC/FeatureServer/0/query`: failed live test: site returned an error
- `/services/2019_Battalions_3/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


# Purdue Center for Regional Development

Public records and map data published by Purdue Center for Regional Development in the United States: Washington State Broadband Survey Data, Washington State Zoning Atlas, BaseMapLayers2024.

- **Category:** government
- **Website:** https://services6.arcgis.com/tboeqGwETr5ppr5Q/arcgis/rest/services
- **API:** https://services6.arcgis.com/tboeqGwETr5ppr5Q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Purdue Center for Regional Development

`government.usgis_purdue_center_services.list` · `GET /services` · passed 3/3 live tests, ~293 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_purdue_center_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BaseMapLayers2024 (Purdue Center for Regional Development)

`government.usgis_purdue_center_top3.get` · `GET /services/BaseMapLayers2024/FeatureServer/5/query` · passed 3/3 live tests, ~95 ms

Base map layers updated on March 19, 2024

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
  "action": "government.usgis_purdue_center_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/07302020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/WAZA_Prototype_Layers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


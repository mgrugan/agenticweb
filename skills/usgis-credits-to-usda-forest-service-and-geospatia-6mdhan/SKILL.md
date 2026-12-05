# Credits to USDA Forest Service and Geospatial Commons

Public records and map data published by Credits to USDA Forest Service and Geospatial Commons in the United States: Boundary Waters Minnesota Moose Harvest, Timber Harvest Data, Bemidji Local Foods WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/6mDhANt9574rbOsK/arcgis/rest/services
- **API:** https://services2.arcgis.com/6mDhANt9574rbOsK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Credits to USDA Forest Service and Ge…

`government.usgis_credits_to_usd_services.list` · `GET /services` · passed 3/3 live tests, ~1158 ms

List the map data services published by Credits to USDA Forest Service and Geospatial Commons

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_credits_to_usd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Timber Harvest Data (Credits to USDA Forest Service and Geospatial Commons)

`government.usgis_credits_to_usd_top2.get` · `GET /services/Timber_Harvest/FeatureServer/0/query` · passed 3/3 live tests, ~808 ms

Shown on the map you shall find active timber harvest and national park regions.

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
  "action": "government.usgis_credits_to_usd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bemidji Local Foods WFL1 (Credits to USDA Forest Service and Geospatial Commons)

`government.usgis_credits_to_usd_top3.get` · `GET /services/Bemidji_Local_Foods_WFL1/FeatureServer/19/query` · passed 3/3 live tests, ~142 ms

This map shows different local food stakeholders around the Bemidji area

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
  "action": "government.usgis_credits_to_usd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Boundary_Waters_Minnesota_Moose_Harvest/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


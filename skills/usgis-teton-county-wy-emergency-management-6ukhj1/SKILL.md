# Teton County WY Emergency Management

Public records and map data published by Teton County WY Emergency Management in the United States: TC COVID Demographics TCHD dashboard, Wyoming Counties, RoadClosures active public.

- **Category:** government
- **Website:** https://services9.arcgis.com/6ukHJ1QHS9lvQoRO/arcgis/rest/services
- **API:** https://services9.arcgis.com/6ukHJ1QHS9lvQoRO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Teton County WY Emergency Management

`government.usgis_teton_county_w_services.list` · `GET /services` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_teton_county_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures active public (Teton County WY Emergency Management)

`government.usgis_teton_county_w_top3.get` · `GET /services/RoadClosures_active_public/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

A public feature layer view used to share active, current road blocks, road closures with location affected, and detour routes.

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
  "action": "government.usgis_teton_county_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/TC_COVID_Demographics_TCHD_dashboard/FeatureServer/0/query`: failed live test: site returned an error
- `/services/DOR__Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


# Washington County MN

Public records and map data published by Washington County MN in the United States: HistoricDistricts, 9. COVID 19 City, Washington County Parks.

- **Category:** government
- **Website:** https://services1.arcgis.com/3fjYPqJf7qalQMlb/arcgis/rest/services
- **API:** https://services1.arcgis.com/3fjYPqJf7qalQMlb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington County MN

`government.usgis_washington_cou_services.list` · `GET /services` · passed 3/3 live tests, ~695 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Washington County Parks (Washington County MN)

`government.usgis_washington_cou_top3.get` · `GET /services/ParksWebsiteMap/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

Washington County Parks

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
  "action": "government.usgis_washington_cou_top3.get",
  "inputs": {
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

- `/services/HistoricDistricts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/COVID_Topic_10_City_2/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


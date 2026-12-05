# Data gathered from United States Forest Service

Public records and map data published by Data gathered from United States Forest Service in the United States: UniversityOfNorthAlabama, Services 2017, UNA Police 2024.

- **Category:** government
- **Website:** https://services1.arcgis.com/4OouWsRyOft5wqPC/arcgis/rest/services
- **API:** https://services1.arcgis.com/4OouWsRyOft5wqPC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data gathered from United States Fore…

`government.usgis_data_gathered_services.list` · `GET /services` · passed 3/3 live tests, ~1657 ms

List the map data services published by Data gathered from United States Forest Service

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_gathered_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UNA Police 2024 (Data gathered from United States Forest Service)

`government.usgis_data_gathered_top3.get` · `GET /services/UNA_Police/FeatureServer/0/query` · passed 3/3 live tests, ~187 ms

UNA Police Department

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
  "action": "government.usgis_data_gathered_top3.get",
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

- `/services/UniversityOfNorthAlabama/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Services_2017/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


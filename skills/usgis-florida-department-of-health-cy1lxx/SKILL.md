# Florida Department of Health

Public records and map data published by Florida Department of Health in the United States: Florida COVID 19 Cases by Day For Time Series, Florida COVID 19 Deaths by Day, Case Maps for COVID19.

- **Category:** government
- **Website:** https://services1.arcgis.com/CY1LXxl9zlJeBuRZ/arcgis/rest/services
- **API:** https://services1.arcgis.com/CY1LXxl9zlJeBuRZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Health

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~319 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Case Maps for COVID19 (Florida Department of Health)

`government.usgis_florida_depart_top3.get` · `GET /services/Case_Maps_for_COVID19/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Case maps for Cases from yesterday, for the past 7 days and for the past 14 days. These data are county-level. Population data are from the U.S. Census American Community Survey (ACS) 5 YR estimates 2014-2018 accessed on 7/23/2020.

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
  "action": "government.usgis_florida_depart_top3.get",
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

- `/services/Florida_COVID_19_Cases_by_Day_For_Time_Series/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Florida_COVID_19_Deaths_by_Day/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


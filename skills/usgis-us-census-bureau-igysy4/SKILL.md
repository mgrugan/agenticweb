# US Census Bureau

Public records and map data published by US Census Bureau in the United States: HABs WeeklyLayer Public VIEW, Tribal Lands, Michigan ZCTA.

- **Category:** government
- **Website:** https://services8.arcgis.com/IGysY44dU9lNnAZQ/arcgis/rest/services
- **API:** https://services8.arcgis.com/IGysY44dU9lNnAZQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tribal Lands (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/Tribal_Lands/FeatureServer/45/query` · passed 3/3 live tests, ~191 ms

Tribally owned land in Michigan per the Bureau of Indian Affairs.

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
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/HABs_WeeklyLayer_Public_VIEW/FeatureServer/22/query`: failed live test: site returned an error
- `/services/Michigan_ZCTA/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


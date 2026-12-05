# City & County of Honolulu

Public records and map data published by City & County of Honolulu in the United States: Park & Ride (Rail), EPA IRA Disadvantaged Communities.

- **Category:** government
- **Website:** https://services.arcgis.com/tNJpAOha4mODLkXz/arcgis/rest/services
- **API:** https://services.arcgis.com/tNJpAOha4mODLkXz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City & County of Honolulu

`government.usgis_city_county_of_services.list` · `GET /services` · passed 3/3 live tests, ~845 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_county_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EPA IRA Disadvantaged Communities (City & County of Honolulu)

`government.usgis_city_county_of_top2.get` · `GET /services/EPA_IRA_Disadvantaged_Communities/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

EPA IRA Disadvantaged Communities, published by City & County of Honolulu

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
  "action": "government.usgis_city_county_of_top2.get",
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

- `/services/Park_and_Ride/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


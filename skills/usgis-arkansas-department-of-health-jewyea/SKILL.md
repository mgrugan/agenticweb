# Arkansas Department of Health

Public records and map data published by Arkansas Department of Health in the United States: Traffic Collisions, CrimeAnalysisData, NYCHotels.

- **Category:** government
- **Website:** https://services7.arcgis.com/JEwYeAy2cc8qOe3o/arcgis/rest/services
- **API:** https://services7.arcgis.com/JEwYeAy2cc8qOe3o/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arkansas Department of Health

`government.usgis_arkansas_depar_services.list` · `GET /services` · passed 3/3 live tests, ~710 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arkansas_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CrimeAnalysisData (Arkansas Department of Health)

`government.usgis_arkansas_depar_top2.get` · `GET /services/CrimeAnalysisData/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

This service has all of the data needed to work through the Analyzing Violent Crime case study. Much of the data was obtained from www.cityofchicago.org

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
  "action": "government.usgis_arkansas_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/collisions/FeatureServer/0/query`: failed live test: site returned an error
- `/services/NYCHotels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


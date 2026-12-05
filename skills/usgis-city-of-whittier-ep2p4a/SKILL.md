# City of Whittier

Public records and map data published by City of Whittier in the United States: Voting Districts, Civic Facilities, CriticalFacilities point.

- **Category:** government
- **Website:** https://services6.arcgis.com/ep2P4aOWGVVBct0i/arcgis/rest/services
- **API:** https://services6.arcgis.com/ep2P4aOWGVVBct0i/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Whittier

`government.usgis_city_of_whitti_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_whitti_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Civic Facilities (City of Whittier)

`government.usgis_city_of_whitti_top2.get` · `GET /services/Civic_Facilities_Again/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Civic facilities, updated to add libraries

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
  "action": "government.usgis_city_of_whitti_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CriticalFacilities point (City of Whittier)

`government.usgis_city_of_whitti_top3.get` · `GET /services/CriticalFacilities_point/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

This layer shows critical and emergency response facilities in the City of Whittier.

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
  "action": "government.usgis_city_of_whitti_top3.get",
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

- `/services/VotingDistricts_Public2/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


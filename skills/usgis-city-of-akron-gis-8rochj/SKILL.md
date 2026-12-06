# City of Akron GIS

Public records and map data published by City of Akron GIS in the United States: City of Akron Jurisdictional Boundary, City of Akron Leaf Collection Program Public, City of Akron Wards.

- **Category:** government
- **Website:** https://services1.arcgis.com/8roChjXOF0iBhNoB/arcgis/rest/services
- **API:** https://services1.arcgis.com/8roChjXOF0iBhNoB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Akron GIS

`government.usgis_city_of_akron_services.list` · `GET /services` · passed 3/3 live tests, ~260 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_akron_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Akron Wards (City of Akron GIS)

`government.usgis_city_of_akron_top3.get` · `GET /services/City_of_Akron_Wards/FeatureServer/0/query` · passed 3/3 live tests, ~224 ms

City of Akron Wards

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
  "action": "government.usgis_city_of_akron_top3.get",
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

- `/services/SummitCountyJurisdiction/FeatureServer/0/query`: failed live test: site returned an error
- `/services/City_of_Akron_Leaf_Collection_Program_public/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


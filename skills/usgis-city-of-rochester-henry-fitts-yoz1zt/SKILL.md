# City of Rochester - Henry Fitts

Public records and map data published by City of Rochester - Henry Fitts in the United States: New York State Public School District Boundaries, TaxParcel Join, Census Tracts in City of Rochester 2020.

- **Category:** government
- **Website:** https://services2.arcgis.com/yoz1ZtATTCokO9nU/arcgis/rest/services
- **API:** https://services2.arcgis.com/yoz1ZtATTCokO9nU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Rochester - Henry Fitts

`government.usgis_city_of_roches_services.list` · `GET /services` · passed 3/3 live tests, ~672 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_roches_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TaxParcel Join (City of Rochester - Henry Fitts)

`government.usgis_city_of_roches_top2.get` · `GET /services/TaxParcel_Join/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Join Table for Parcel Lineage in Experience Builder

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
  "action": "government.usgis_city_of_roches_top2.get",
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

- `/services/Public_School_District_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Extract_Data_Dec_14__2022__5_21_49_PM/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


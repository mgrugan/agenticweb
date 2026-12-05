# Iowa Department of Natural Resources

Public records and map data published by Iowa Department of Natural Resources in the United States: State of Iowa Boundary, Iowa Credit Unions Public, Utilities Certified Site.

- **Category:** government
- **Website:** https://services.arcgis.com/vPD5PVLI6sfkZ5E4/arcgis/rest/services
- **API:** https://services.arcgis.com/vPD5PVLI6sfkZ5E4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Natural Resources

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~562 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities Certified Site (Iowa Department of Natural Resources)

`government.usgis_iowa_departmen_top3.get` · `GET /services/Utilities_Certified_Site/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

Utility information for certified sites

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
  "action": "government.usgis_iowa_departmen_top3.get",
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

- `/services/State_of_Iowa_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Iowa_Credit_Unions_Public/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


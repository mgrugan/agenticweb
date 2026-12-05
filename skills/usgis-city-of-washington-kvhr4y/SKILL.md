# City of Washington

Public records and map data published by City of Washington in the United States: City Boundary (VIEW), Address Points, Hydrography (Edit).

- **Category:** government
- **Website:** https://services1.arcgis.com/KvhR4yxUNNPvtbwc/arcgis/rest/services
- **API:** https://services1.arcgis.com/KvhR4yxUNNPvtbwc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Washington

`government.usgis_city_of_washin_services.list` · `GET /services` · passed 3/3 live tests, ~176 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_washin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address Points (City of Washington)

`government.usgis_city_of_washin_top2.get` · `GET /services/City_of_Washington_Addresses_011717/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

City of Washington Addresses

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
  "action": "government.usgis_city_of_washin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hydrography (Edit) (City of Washington)

`government.usgis_city_of_washin_top3.get` · `GET /services/City_of_Washington_Hydrography/FeatureServer/0/query` · passed 3/3 live tests, ~179 ms

Water Features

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
  "action": "government.usgis_city_of_washin_top3.get",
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

- `/services/City_Boundary_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


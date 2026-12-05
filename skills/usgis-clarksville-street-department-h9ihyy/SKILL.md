# Clarksville Street Department

Public records and map data published by Clarksville Street Department in the United States: Clarksville LocalRoads, Stormwater Structures view, Stormwater Pipes view.

- **Category:** government
- **Website:** https://services6.arcgis.com/H9ihyy27OU16MQR3/arcgis/rest/services
- **API:** https://services6.arcgis.com/H9ihyy27OU16MQR3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Clarksville Street Department

`government.usgis_clarksville_st_services.list` · `GET /services` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clarksville_st_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stormwater Structures view (Clarksville Street Department)

`government.usgis_clarksville_st_top2.get` · `GET /services/Stormwater_Structures_view/FeatureServer/176/query` · passed 3/3 live tests, ~129 ms

Stormwater structures identified or constructed within the City of Clarksville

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
  "action": "government.usgis_clarksville_st_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater Pipes view (Clarksville Street Department)

`government.usgis_clarksville_st_top3.get` · `GET /services/Stormwater_Pipes_view/FeatureServer/196/query` · passed 3/3 live tests, ~90 ms

Stormwater Pipes identified within the City of Clarksville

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
  "action": "government.usgis_clarksville_st_top3.get",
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

- `/services/Clarksville_LocalRoads/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


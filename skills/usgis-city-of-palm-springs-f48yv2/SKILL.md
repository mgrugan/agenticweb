# City of Palm Springs

Public records and map data published by City of Palm Springs in the United States: TylerEPL, Palm Springs City Boundary.

- **Category:** government
- **Website:** https://services.arcgis.com/f48yV21HSEYeCYMI/arcgis/rest/services
- **API:** https://services.arcgis.com/f48yV21HSEYeCYMI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Palm Springs

`government.usgis_city_of_palm_s_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_palm_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TylerEPL (City of Palm Springs)

`government.usgis_city_of_palm_s_top1.get` · `GET /services/TylerEPL/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

TylerEPL, published by City of Palm Springs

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
  "action": "government.usgis_city_of_palm_s_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Palm Springs

`government.usgis_city_of_palm_s_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TylerEPL"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_city_of_palm_s_rows.get",
  "inputs": {
    "service": "TylerEPL",
    "layer": 0,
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

- `/services/City_of_PS_Boundary/FeatureServer/0/query`: failed live test: site returned an error


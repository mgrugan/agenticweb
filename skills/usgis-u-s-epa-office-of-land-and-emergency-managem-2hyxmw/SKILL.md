# U.S. EPA Office of Land and Emergency Management

Public records and map data published by U.S. EPA Office of Land and Emergency Management in the United States: Cielo zipcodes, CA Counties, Cal Enviroscreen 4.

- **Category:** government
- **Website:** https://services7.arcgis.com/2hYXmwteFLemN5bW/arcgis/rest/services
- **API:** https://services7.arcgis.com/2hYXmwteFLemN5bW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_services.list` · `GET /services` · passed 3/3 live tests, ~13395 ms

List the map data services published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_epa_office_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cielo zipcodes (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top1.get` · `GET /services/Cielo_zipcodes/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

test feature service for zipcode data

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
  "action": "government.usgis_u_s_epa_office_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. EPA Office of Land and Emergen…

`government.usgis_u_s_epa_office_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

Get rows from any data layer published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cielo_zipcodes"` |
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
  "action": "government.usgis_u_s_epa_office_rows.get",
  "inputs": {
    "service": "Cielo_zipcodes",
    "layer": 0,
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

- `/services/CA_Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Cal_Enviroscreen_4_shpfile/FeatureServer/0/query`: failed live test: site returned an error


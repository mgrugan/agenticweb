# Indianapolis Metropolitan Planning Organization (IMPO)

Public records and map data published by Indianapolis Metropolitan Planning Organization (IMPO) in the United States: Indy Regional Centers Analysis Regional Activity Center Types, 2018 2025 Fatal and SSI Crash Data, 2012 Urban Area Indianapolis Adjusted FHWA.

- **Category:** government
- **Website:** https://services5.arcgis.com/qVN2o0aio8BMbwcJ/arcgis/rest/services
- **API:** https://services5.arcgis.com/qVN2o0aio8BMbwcJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Indianapolis Metropolitan Planning Or…

`government.usgis_indianapolis_m_services.list` · `GET /services` · passed 3/3 live tests, ~659 ms

List the map data services published by Indianapolis Metropolitan Planning Organization (IMPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_indianapolis_m_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Indy Regional Centers Analysis Regional Activity Center Types (Indianapolis M…

`government.usgis_indianapolis_m_top1.get` · `GET /services/Indy_Regional_Centers_Analysis___Regional_Activity_Center_Types/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Indy Regional Centers Analysis Regional Activity Center Types, published by Indianapolis Metropolitan Planning Organization (IMPO)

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
  "action": "government.usgis_indianapolis_m_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Indianapolis Metropolitan Planning …

`government.usgis_indianapolis_m_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

Get rows from any data layer published by Indianapolis Metropolitan Planning Organization (IMPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Indy_Regional_Centers_Analysis___Regional_Activity_Center_Types"` |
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
  "action": "government.usgis_indianapolis_m_rows.get",
  "inputs": {
    "service": "Indy_Regional_Centers_Analysis___Regional_Activity_Center_Types",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/2015_2017_Crash_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/2012_UAB/FeatureServer/0/query`: failed live test: site returned an error


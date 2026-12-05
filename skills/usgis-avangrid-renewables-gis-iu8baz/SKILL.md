# Avangrid Renewables GIS

Public records and map data published by Avangrid Renewables GIS in the United States: Avangrid Renewables Operating Assets, CWW Onshore Route, MA Manufacturing Ports.

- **Category:** government
- **Website:** https://services7.arcgis.com/iU8baZHhUTFjyxkJ/arcgis/rest/services
- **API:** https://services7.arcgis.com/iU8baZHhUTFjyxkJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Avangrid Renewables GIS

`government.usgis_avangrid_renew_services.list` · `GET /services` · passed 3/3 live tests, ~272 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_avangrid_renew_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CWW Onshore Route (Avangrid Renewables GIS)

`government.usgis_avangrid_renew_top2.get` · `GET /services/CWW_Onshore_Route/FeatureServer/13/query` · passed 3/3 live tests, ~137 ms

Onshore route for public development map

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
  "action": "government.usgis_avangrid_renew_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MA Manufacturing Ports (Avangrid Renewables GIS)

`government.usgis_avangrid_renew_top3.get` · `GET /services/MA_Manufacturing_Ports_2/FeatureServer/102/query` · passed 3/3 live tests, ~263 ms

Massachusetts Manufacturing Ports New England Wind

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
  "action": "government.usgis_avangrid_renew_top3.get",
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

- `/services/Operating_Projects/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error


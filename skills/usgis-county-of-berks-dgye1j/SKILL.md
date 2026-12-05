# County of Berks

Public records and map data published by County of Berks in the United States: ElectionResults dashboard General 2026, ElectionResults join General 2026, Berks County Parcels.

- **Category:** government
- **Website:** https://services3.arcgis.com/dGYe1jDYrTw1wwpc/arcgis/rest/services
- **API:** https://services3.arcgis.com/dGYe1jDYrTw1wwpc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Berks

`government.usgis_county_of_berk_services.list` · `GET /services` · passed 3/3 live tests, ~274 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_berk_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ElectionResults dashboard General 2026 (County of Berks)

`government.usgis_county_of_berk_top1.get` · `GET /services/ElectionResults_dashboard_878c3_a00d9_73a7a_53a1e/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

A feature layer view used to monitor results for elected offices, proposals, and voter turnout.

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
  "action": "government.usgis_county_of_berk_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ElectionResults join General 2026 (County of Berks)

`government.usgis_county_of_berk_top2.get` · `GET /services/ElectionResults_join_d9974_a925d_3474f_dbc01/FeatureServer/0/query` · passed 3/3 live tests, ~152 ms

A feature layer view used to store election results for a specific geography (for example, precinct, county).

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
  "action": "government.usgis_county_of_berk_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Berks County Parcels (County of Berks)

`government.usgis_county_of_berk_top3.get` · `GET /services/Berks_County_Parcels_V2/FeatureServer/2/query` · passed 3/3 live tests, ~58 ms

Polygon layer representing the real parcel boundaries as interpreted and mapped from legal descriptions of recorded land record documents for the County of Berks. The parcel boundary base was assembled and is maintained using coordinate geometry and from legal descriptions as found on recorded land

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
  "action": "government.usgis_county_of_berk_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Berks

`government.usgis_county_of_berk_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElectionResults_dashboard_878c3_a00d9_73a7a_53a1e"` |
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
  "action": "government.usgis_county_of_berk_rows.get",
  "inputs": {
    "service": "ElectionResults_dashboard_878c3_a00d9_73a7a_53a1e",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.


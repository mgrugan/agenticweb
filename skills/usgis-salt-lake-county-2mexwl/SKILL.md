# Salt Lake County

Public records and map data published by Salt Lake County in the United States: NewEnerGov WFL1, HGID, Engineering Viewer.

- **Category:** government
- **Website:** https://services3.arcgis.com/2mExWLvPG4dA2gsK/arcgis/rest/services
- **API:** https://services3.arcgis.com/2mExWLvPG4dA2gsK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Salt Lake County

`government.usgis_salt_lake_coun_services.list` · `GET /services` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_salt_lake_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NewEnerGov WFL1 (Salt Lake County)

`government.usgis_salt_lake_coun_top1.get` · `GET /services/NewEnerGov_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~261 ms

Parcels and addresses for EnerGov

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
  "action": "government.usgis_salt_lake_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HGID (Salt Lake County)

`government.usgis_salt_lake_coun_top2.get` · `GET /services/HGID/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

HGID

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
  "action": "government.usgis_salt_lake_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Engineering Viewer (Salt Lake County)

`government.usgis_salt_lake_coun_top3.get` · `GET /services/Engineering_Viewer/FeatureServer/1/query` · passed 3/3 live tests, ~197 ms

Engineering Viewer - Propipe Data 2020, Culinary Water, Sewer, Drinking Water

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
  "action": "government.usgis_salt_lake_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Salt Lake County

`government.usgis_salt_lake_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NewEnerGov_WFL1"` |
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
  "action": "government.usgis_salt_lake_coun_rows.get",
  "inputs": {
    "service": "NewEnerGov_WFL1",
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


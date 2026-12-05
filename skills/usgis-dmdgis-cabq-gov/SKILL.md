# dmdgis.cabq.gov

Public records and map data published by dmdgis.cabq.gov in the United States: Streetlight Locations Public, Recurring Construction Moratoriums PUBLIC.

- **Category:** government
- **Website:** https://dmdgis.cabq.gov/server/rest/services
- **API:** https://dmdgis.cabq.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dmdgis.cabq.gov

`government.usgis_dmdgis_cabq_services.list` · `GET /services` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dmdgis_cabq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streetlight Locations Public (dmdgis.cabq.gov)

`government.usgis_dmdgis_cabq_top1.get` · `GET /services/Streetlight_Locations_Public/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Referenced streetlight layer with restricted view of Dalkia incident table for use in public dashboard, editing disabled. Append enabled.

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
  "action": "government.usgis_dmdgis_cabq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recurring Construction Moratoriums PUBLIC (dmdgis.cabq.gov)

`government.usgis_dmdgis_cabq_top2.get` · `GET /services/Construction_Coordination/Recurring_Construction_Moratoriums/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Roads and areas subject to seasonal construction moratoriums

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
  "action": "government.usgis_dmdgis_cabq_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by dmdgis.cabq.gov

`government.usgis_dmdgis_cabq_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~94 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Streetlight_Locations_Public"` |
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
  "action": "government.usgis_dmdgis_cabq_rows.get",
  "inputs": {
    "service": "Streetlight_Locations_Public",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dmdgis.cabq.gov.


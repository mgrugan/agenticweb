# New Jersey Department of Community Affairs

Public records and map data published by New Jersey Department of Community Affairs in the United States: Urban Enterprise Zones in New Jersey, NJ Areas in Need of Redevelopment, 2018 New Jersey Big Permits.

- **Category:** government
- **Website:** https://services.arcgis.com/Aur8tCo478N3VovT/arcgis/rest/services
- **API:** https://services.arcgis.com/Aur8tCo478N3VovT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Jersey Department of Community Af…

`government.usgis_new_jersey_dep_services.list` · `GET /services` · passed 3/3 live tests, ~360 ms

List the map data services published by New Jersey Department of Community Affairs

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_jersey_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Urban Enterprise Zones in New Jersey (New Jersey Department of Community Affa…

`government.usgis_new_jersey_dep_top1.get` · `GET /services/Govt_admin_UEZ_bnd/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

The current UEZ boundary data were generated to provide digital spatial representation of New Jersey's Urban Enterprise Zones (UEZ), located statewide, for use in a Geographic Information System (GIS). These data are intended to help businesses and agencies and interested parties determine whether a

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
  "action": "government.usgis_new_jersey_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NJ Areas in Need of Redevelopment (New Jersey Department of Community Affairs)

`government.usgis_new_jersey_dep_top2.get` · `GET /services/NJ_Areas_in_Need_of_Redevelopment/FeatureServer/0/query` · passed 3/3 live tests, ~187 ms

A statewide identification of areas determined, by municipal governing bodies, to be in need of redevelopment.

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
  "action": "government.usgis_new_jersey_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Jersey Department of Community …

`government.usgis_new_jersey_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

Get rows from any data layer published by New Jersey Department of Community Affairs

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Govt_admin_UEZ_bnd"` |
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
  "action": "government.usgis_new_jersey_dep_rows.get",
  "inputs": {
    "service": "Govt_admin_UEZ_bnd",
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

- `/services/2019_New_Jersey_Big_Permits/FeatureServer/0/query`: failed live test: site returned an error


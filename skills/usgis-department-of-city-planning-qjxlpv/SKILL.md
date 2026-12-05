# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: Opportunity Zones Map Pluto Selection JMBC, Current Coalport Boundary, NYCnta.

- **Category:** government
- **Website:** https://services7.arcgis.com/qjxlpVFDTQ2NLK54/arcgis/rest/services
- **API:** https://services7.arcgis.com/qjxlpVFDTQ2NLK54/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~411 ms

List the map data services published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Opportunity Zones Map Pluto Selection JMBC (Department of City Planning.)

`government.usgis_department_of_top1.get` · `GET /services/Opportunity_Zones_Map_Pluto_Selection__ORCA/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

clipped mapPluto opportunity zones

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYCnta (Department of City Planning.)

`government.usgis_department_of_top3.get` · `GET /services/Neighborhoods___nynta/FeatureServer/1/query` · passed 3/3 live tests, ~94 ms

These boundaries were initially created by the Department of City Planning for small area population projections. However, NTAs are now being used to present...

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Department of City Planning

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Opportunity_Zones_Map_Pluto_Selection__ORCA"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "Opportunity_Zones_Map_Pluto_Selection__ORCA",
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

- `/services/Current_Coalport_Boundary/FeatureServer/0/query`: failed live test: site returned an error


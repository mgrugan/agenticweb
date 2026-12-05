# City of Austin Transportation Department

Public records and map data published by City of Austin Transportation Department in the United States: BOUNDARIES counties, BOUNDARIES single member districts, BOUNDARIES jurisdictions.

- **Category:** government
- **Website:** https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest/services
- **API:** https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Austin Transportation Department

`government.usgis_city_of_austin_services.list` · `GET /services` · passed 3/3 live tests, ~4021 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_austin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BOUNDARIES counties (City of Austin Transportation Department)

`government.usgis_city_of_austin_top1.get` · `GET /services/BOUNDARIES_counties/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

Counties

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
  "action": "government.usgis_city_of_austin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BOUNDARIES single member districts (City of Austin Transportation Department)

`government.usgis_city_of_austin_top2.get` · `GET /services/BOUNDARIES_single_member_districts/FeatureServer/0/query` · passed 3/3 live tests, ~635 ms

Single Member District boundaries.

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
  "action": "government.usgis_city_of_austin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BOUNDARIES jurisdictions (City of Austin Transportation Department)

`government.usgis_city_of_austin_top3.get` · `GET /services/BOUNDARIES_jurisdictions/FeatureServer/0/query` · passed 3/3 live tests, ~34 ms

Delineate jurisdictional boundaries for the City of Austin and surrounding cities relating to Public Safety response area.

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
  "action": "government.usgis_city_of_austin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Austin Transportation Depar…

`government.usgis_city_of_austin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by City of Austin Transportation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BOUNDARIES_counties"` |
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
  "action": "government.usgis_city_of_austin_rows.get",
  "inputs": {
    "service": "BOUNDARIES_counties",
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


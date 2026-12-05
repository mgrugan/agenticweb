# Fauquier County GIS

Public records and map data published by Fauquier County GIS in the United States: COMMUNITY SERVICES MAP Published, Data Stream Service Locations.

- **Category:** government
- **Website:** https://services.arcgis.com/oAoeYJ1kqmAwcEC2/arcgis/rest/services
- **API:** https://services.arcgis.com/oAoeYJ1kqmAwcEC2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fauquier County GIS

`government.usgis_fauquier_count_services.list` · `GET /services` · passed 3/3 live tests, ~588 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fauquier_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COMMUNITY SERVICES MAP Published (Fauquier County GIS)

`government.usgis_fauquier_count_top1.get` · `GET /services/COMMUNITY_SERVICES_MAP_Published/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

This map shows the location of commonly requested community service offices.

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
  "action": "government.usgis_fauquier_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Data Stream Service Locations (Fauquier County GIS)

`government.usgis_fauquier_count_top2.get` · `GET /services/Data_Stream_Service_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

This mapping application is to assist users in determining their proximity to a Data Stream tower and which service area they fall within.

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
  "action": "government.usgis_fauquier_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Fauquier County GIS

`government.usgis_fauquier_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COMMUNITY_SERVICES_MAP_Published"` |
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
  "action": "government.usgis_fauquier_count_rows.get",
  "inputs": {
    "service": "COMMUNITY_SERVICES_MAP_Published",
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


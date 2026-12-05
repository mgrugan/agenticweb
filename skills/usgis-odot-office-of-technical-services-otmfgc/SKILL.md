# ODOT Office of Technical Services

Public records and map data published by ODOT Office of Technical Services in the United States: GCE Survey Search 1996 to Present 230721 WFL1, REFER COUNTY, GeaugaCutOut.

- **Category:** government
- **Website:** https://services3.arcgis.com/otmFGc3Z1CITN3V3/arcgis/rest/services
- **API:** https://services3.arcgis.com/otmFGc3Z1CITN3V3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GCE Survey Search 1996 to Present 230721 WFL1 (ODOT Office of Technical Servi…

`government.usgis_odot_office_of_top1.get` · `GET /services/GCE_Survey_Search_1996_to_Present_230721_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Geauga County Engineer's Index to surveys 1996 to Present.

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
  "action": "government.usgis_odot_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GeaugaCutOut (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top3.get` · `GET /services/GeaugaCutOut/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Ohio Counties greyed in with a cutout for Geauga County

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
  "action": "government.usgis_odot_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT Office of Technical Services

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GCE_Survey_Search_1996_to_Present_230721_WFL1"` |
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
  "action": "government.usgis_odot_office_of_rows.get",
  "inputs": {
    "service": "GCE_Survey_Search_1996_to_Present_230721_WFL1",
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

## Not used

- `/services/REFER_COUNTY/FeatureServer/0/query`: failed live test: site returned an error


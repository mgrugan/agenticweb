# ODOT Office of Technical Services

Public records and map data published by ODOT Office of Technical Services in the United States: Midview Local Schools Levy Tax Info WFL1, Twinsburg CSD Tax Levy Map WFL1, LCATS Boundary.

- **Category:** government
- **Website:** https://services8.arcgis.com/OWx5hehlR3kVShgl/arcgis/rest/services
- **API:** https://services8.arcgis.com/OWx5hehlR3kVShgl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~272 ms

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

### Midview Local Schools Levy Tax Info WFL1 (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top1.get` · `GET /services/Midview_Local_Schools_Levy_Tax_Info_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Midview Local School District levy tax info resource for the upcoming May 6, 2023 general election.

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

### Twinsburg CSD Tax Levy Map WFL1 (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top2.get` · `GET /services/Twinsburg_CSD_Tax_Levy_Map_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~106 ms

Twinsburg CSD Tax Levy Map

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
  "action": "government.usgis_odot_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LCATS Boundary (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top3.get` · `GET /services/LCATS_Bound/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

LCATS Boundary (2025 update)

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

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Midview_Local_Schools_Levy_Tax_Info_WFL1"` |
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
    "service": "Midview_Local_Schools_Levy_Tax_Info_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.


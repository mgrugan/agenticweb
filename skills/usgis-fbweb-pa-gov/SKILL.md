# Pennsylvania Fish and Boat Commission

Public records and map data published by Pennsylvania Fish and Boat Commission in the United States: Law Enforcement Regions, Area Fisheries Managers Areas, Trout Stocked Streams - 2024.

- **Category:** government
- **Website:** https://fbweb.pa.gov/arcgis/rest/services
- **API:** https://fbweb.pa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Fish and Boat Commission

`government.usgis_fbweb_pa_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fbweb_pa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Law Enforcement Regions (Pennsylvania Fish and Boat Commission)

`government.usgis_fbweb_pa_top1.get` · `GET /services/PFBC_Map_Services/LawEnforcement_Regions/MapServer/0/query` · passed 3/3 live tests, ~72 ms

Boundaries of the PFBC Law Enforcement Regions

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
  "action": "government.usgis_fbweb_pa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Area Fisheries Managers Areas (Pennsylvania Fish and Boat Commission)

`government.usgis_fbweb_pa_top2.get` · `GET /services/PFBC_Map_Services/AFM_Areas/MapServer/0/query` · passed 3/3 live tests, ~73 ms

To be utilized with various maps to depict PFBC AFM Areas.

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
  "action": "government.usgis_fbweb_pa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trout Stocked Streams - 2024 (Pennsylvania Fish and Boat Commission)

`government.usgis_fbweb_pa_top3.get` · `GET /services/PFBC_Map_Services/TroutStocked2024/MapServer/0/query` · passed 3/3 live tests, ~81 ms

Mapping and analysis of the stocked trout waters in Pennsylvania for 2024. Promotion of Pennsylvania trout fishing opportunities.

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
  "action": "government.usgis_fbweb_pa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://fbweb.pa.gov.


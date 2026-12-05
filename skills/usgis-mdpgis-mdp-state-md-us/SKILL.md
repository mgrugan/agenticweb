# Maryland Department of Planning

Public records and map data published by Maryland Department of Planning in the United States: Generalized Zoning 2025, Medusa - Maryland Historical Trust.

- **Category:** government
- **Website:** https://mdpgis.mdp.state.md.us/arcgis/rest/services
- **API:** https://mdpgis.mdp.state.md.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maryland Department of Planning

`government.usgis_mdpgis_mdp_sta_services.list` · `GET /services` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mdpgis_mdp_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Generalized Zoning 2025 (Maryland Department of Planning)

`government.usgis_mdpgis_mdp_sta_top1.get` · `GET /services/PlanningCadastre/Generalized_Zoning_2025/MapServer/0/query` · passed 3/3 live tests, ~77 ms

The 2025 version of generalized zoning updated the county level zoning from the previous version by aggregating zoning map updates, text amendments, and zoning overhauls that are provided by the counties. It also updated the generalized zoning for all municipal annexations that MDP received for revi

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
  "action": "government.usgis_mdpgis_mdp_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Medusa - Maryland Historical Trust (Maryland Department of Planning)

`government.usgis_mdpgis_mdp_sta_top2.get` · `GET /services/MHT/Medusa/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Medusa is the Maryland Historical Trust's online database of architectural and archeological sites and standing structures.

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
  "action": "government.usgis_mdpgis_mdp_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mdpgis.mdp.state.md.us.


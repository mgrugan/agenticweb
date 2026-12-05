# California Water Resources Control Board

Public records and map data published by California Water Resources Control Board in the United States: California Drinking Water System Area Boundaries (SABL), Regional Board Boundary Features.

- **Category:** government
- **Website:** https://gispublic.waterboards.ca.gov/portalserver/rest/services
- **API:** https://gispublic.waterboards.ca.gov/portalserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Water Resources Control Board

`government.usgis_gispublic_wate_services.list` · `GET /services` · passed 3/3 live tests, ~313 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gispublic_wate_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Drinking Water System Area Boundaries (SABL) (California Water Res…

`government.usgis_gispublic_wate_top1.get` · `GET /services/Drinking_Water/California_Drinking_Water_System_Area_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~195 ms

System area boundaries of drinking water service providers, as verified by the Division of Drinking Water, State Water Resources Control Board.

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
  "action": "government.usgis_gispublic_wate_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regional Board Boundary Features (California Water Resources Control Board)

`government.usgis_gispublic_wate_top2.get` · `GET /services/Hosted/Regional_Board_Boundary_Features/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

State and Regional Water Board offices and jurisdictional boundaries, published as a feature service to enable selection and export spatial features.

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
  "action": "government.usgis_gispublic_wate_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gispublic.waterboards.ca.gov.


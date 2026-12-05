# server.azgeo.az.gov

Public records and map data published by server.azgeo.az.gov in the United States: AZ PSAP Boundary - Radius.

- **Category:** government
- **Website:** https://server.azgeo.az.gov/arcgis/rest/services
- **API:** https://server.azgeo.az.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by server.azgeo.az.gov

`government.usgis_server_azgeo_a_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_server_azgeo_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AZ PSAP Boundary - Radius (server.azgeo.az.gov)

`government.usgis_server_azgeo_a_top1.get` · `GET /services/az911/Arizona_PSAP_Boundary/FeatureServer/1/query` · passed 3/3 live tests, ~107 ms

Feature layer to be added to Radius map in Rapid Deploy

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
  "action": "government.usgis_server_azgeo_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://server.azgeo.az.gov.


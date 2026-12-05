# Cape Cod Commission

Public records and map data published by Cape Cod Commission in the United States: Town Lines, Ponds, Vulnerability Ribbon.

- **Category:** government
- **Website:** https://gis-services.capecodcommission.org/arcgis/rest/services
- **API:** https://gis-services.capecodcommission.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cape Cod Commission

`government.usgis_gis_services_c_services.list` · `GET /services` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_services_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town Lines (Cape Cod Commission)

`government.usgis_gis_services_c_top1.get` · `GET /services/Reference/Boundaries/MapServer/1/query` · passed 3/3 live tests, ~577 ms

Cartographic dataset to illustrate town lines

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
  "action": "government.usgis_gis_services_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vulnerability Ribbon (Cape Cod Commission)

`government.usgis_gis_services_c_top3.get` · `GET /services/CoastalPlanner/CapeCodCoastalPlanner/MapServer/0/query` · passed 3/3 live tests, ~425 ms

This layer was created based on the South Carolina Vulnerability Index to characterize the entire coast of Cape Cod with a generalized depiction of localized coastal vulnerability.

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
  "action": "government.usgis_gis_services_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis-services.capecodcommission.org.

## Not used

- `/services/Reference/Water/MapServer/0/query`: failed live test: site returned an error


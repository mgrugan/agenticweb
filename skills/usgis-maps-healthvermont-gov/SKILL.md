# Vermont Department of Health

Public records and map data published by Vermont Department of Health in the United States: Hospitals In or Near Vermont, VT Data - Radon Tests by Town.

- **Category:** government
- **Website:** https://maps.healthvermont.gov/arcgis/rest/services
- **API:** https://maps.healthvermont.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Department of Health

`government.usgis_maps_healthver_services.list` · `GET /services` · passed 3/3 live tests, ~442 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_healthver_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hospitals In or Near Vermont (Vermont Department of Health)

`government.usgis_maps_healthver_top1.get` · `GET /services/VDH/VDHReferenceMap/MapServer/0/query` · passed 3/3 live tests, ~68 ms

Hospitals In or Near Vermont, published by Vermont Department of Health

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
  "action": "government.usgis_maps_healthver_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VT Data - Radon Tests by Town (Vermont Department of Health)

`government.usgis_maps_healthver_top2.get` · `GET /services/VDH/EnvHealthRadonRisk_Testing/MapServer/0/query` · passed 3/3 live tests, ~778 ms

Analysis of radon tests conducted between 1994 to 2025 in Vermont by town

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
  "action": "government.usgis_maps_healthver_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.healthvermont.gov.


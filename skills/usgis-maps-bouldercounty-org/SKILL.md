# Boulder County Land Use

Public records and map data published by Boulder County Land Use in the United States: Floodplain - Regulatory Composite, Platted Areas, Zoning Districts - Current.

- **Category:** government
- **Website:** https://maps.bouldercounty.org/arcgis/rest/services
- **API:** https://maps.bouldercounty.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Boulder County Land Use

`government.usgis_maps_boulderco_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_boulderco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Floodplain - Regulatory Composite (Boulder County Land Use)

`government.usgis_maps_boulderco_top1.get` · `GET /services/HAZARD/FLOODPLAIN_REG_COMPOSITE/MapServer/0/query` · passed 3/3 live tests, ~75 ms

Regulatory Composite Floodplain Layer - a combination of the Boulder County- and FEMA-Regulated Flood Hazard Zones.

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
  "action": "government.usgis_maps_boulderco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Platted Areas (Boulder County Land Use)

`government.usgis_maps_boulderco_top2.get` · `GET /services/PLANNING/LUC_PlattedAreas/MapServer/0/query` · passed 3/3 live tests, ~969 ms

Platted Areas. Includes subdivision plats and other plats.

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
  "action": "government.usgis_maps_boulderco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts - Current (Boulder County Land Use)

`government.usgis_maps_boulderco_top3.get` · `GET /services/PLANNING/LUC_ZoningDistricts/MapServer/0/query` · passed 3/3 live tests, ~74 ms

Zoning Map of the base zoning districts for unincorporated Boulder County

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
  "action": "government.usgis_maps_boulderco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.bouldercounty.org.


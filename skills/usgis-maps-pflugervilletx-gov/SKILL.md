# maps.pflugervilletx.gov

Public records and map data published by maps.pflugervilletx.gov in the United States: Lot Lines, Municipal Utility District, Zoning Districts.

- **Category:** government
- **Website:** https://maps.pflugervilletx.gov/arcgis/rest/services
- **API:** https://maps.pflugervilletx.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.pflugervilletx.gov

`government.usgis_maps_pflugervi_services.list` · `GET /services` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_pflugervi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lot Lines (maps.pflugervilletx.gov)

`government.usgis_maps_pflugervi_top1.get` · `GET /services/Planning/Lot_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~348 ms

Lot boundary lines in the City of Pflugerville, TX and its extra-territorial jurisdiction.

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
  "action": "government.usgis_maps_pflugervi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Utility District (maps.pflugervilletx.gov)

`government.usgis_maps_pflugervi_top2.get` · `GET /services/Planning/Municipal_Utility_District/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Municipal Utility Districts (MUD) In the City of Pflugerville, TX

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
  "action": "government.usgis_maps_pflugervi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts (maps.pflugervilletx.gov)

`government.usgis_maps_pflugervi_top3.get` · `GET /services/Planning/Zoning_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Zoning Districts for the City of Pflugerville, TX.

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
  "action": "government.usgis_maps_pflugervi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.pflugervilletx.gov.


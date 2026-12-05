# maps.bouldercolorado.gov

Public records and map data published by maps.bouldercolorado.gov in the United States: Proposed Library District.

- **Category:** government
- **Website:** https://maps.bouldercolorado.gov/arcgis/rest/services
- **API:** https://maps.bouldercolorado.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.bouldercolorado.gov

`government.usgis_maps_boulderco_services.list` · `GET /services` · passed 3/3 live tests, ~96 ms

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

### Proposed Library District (maps.bouldercolorado.gov)

`government.usgis_maps_boulderco_top1.get` · `GET /services/general/LibraryDistrict/MapServer/0/query` · passed 3/3 live tests, ~174 ms

The proposed boundary for Boulder's library district. Petitioners approved a ballot measure to form a library district for Boulder and the surrounding area in early June 2022. The measure will be put in front of voters in November 2022.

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

## Site map

Crawled 0 page(s) on https://maps.bouldercolorado.gov.


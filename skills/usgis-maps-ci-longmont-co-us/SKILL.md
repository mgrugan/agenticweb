# maps.ci.longmont.co.us

Public records and map data published by maps.ci.longmont.co.us in the United States: City Boundary, Parks.

- **Category:** government
- **Website:** https://maps.ci.longmont.co.us/arcgis_public/rest/services
- **API:** https://maps.ci.longmont.co.us/arcgis_public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.ci.longmont.co.us

`government.usgis_maps_ci_longmo_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_ci_longmo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundary (maps.ci.longmont.co.us)

`government.usgis_maps_ci_longmo_top1.get` · `GET /services/LongmontData/Longmont_City_Boundary/MapServer/0/query` · passed 3/3 live tests, ~3422 ms

Longmont Colorado city boundary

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
  "action": "government.usgis_maps_ci_longmo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks (maps.ci.longmont.co.us)

`government.usgis_maps_ci_longmo_top2.get` · `GET /services/LongmontData/LongmontParks/FeatureServer/0/query` · passed 3/3 live tests, ~3442 ms

Longmont Colorado parks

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
  "action": "government.usgis_maps_ci_longmo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.ci.longmont.co.us.


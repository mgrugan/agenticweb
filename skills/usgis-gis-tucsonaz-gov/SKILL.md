# gis.tucsonaz.gov

Public records and map data published by gis.tucsonaz.gov in the United States: Liquor License - Active, HOA COT.

- **Category:** government
- **Website:** https://gis.tucsonaz.gov/public/rest/services
- **API:** https://gis.tucsonaz.gov/public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.tucsonaz.gov

`government.usgis_gis_tucsonaz_services.list` · `GET /services` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_tucsonaz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Liquor License - Active (gis.tucsonaz.gov)

`government.usgis_gis_tucsonaz_top1.get` · `GET /services/PublicMaps/PermitsCode/MapServer/9/query` · passed 3/3 live tests, ~482 ms

Active liquor licenses in Pima County.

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
  "action": "government.usgis_gis_tucsonaz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HOA COT (gis.tucsonaz.gov)

`government.usgis_gis_tucsonaz_top2.get` · `GET /services/PublicMaps/NeighborhoodsPlans/MapServer/0/query` · passed 3/3 live tests, ~2132 ms

Layer containing data on homeowners associations in the City of Tucson. This layer includes details such as the HOA name, active status, lot count, and CCR sequence number. The geometry displays the boundaries of each homeowners association.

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
  "action": "government.usgis_gis_tucsonaz_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.tucsonaz.gov.


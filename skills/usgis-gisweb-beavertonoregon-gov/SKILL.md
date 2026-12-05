# City of Beaverton

Public records and map data published by City of Beaverton in the United States: Beaverton Land Use, Beaverton City Limits, Beaverton Street Maintenance.

- **Category:** government
- **Website:** https://gisweb.beavertonoregon.gov/server/rest/services
- **API:** https://gisweb.beavertonoregon.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Beaverton

`government.usgis_gisweb_beavert_services.list` · `GET /services` · passed 3/3 live tests, ~433 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_beavert_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Beaverton Land Use (City of Beaverton)

`government.usgis_gisweb_beavert_top1.get` · `GET /services/Public_SharedServices/pubPlanning/MapServer/28/query` · passed 3/3 live tests, ~713 ms

Polygon land use districts and related planning attributes for the City of Beaverton, Oregon.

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
  "action": "government.usgis_gisweb_beavert_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Beaverton City Limits (City of Beaverton)

`government.usgis_gisweb_beavert_top2.get` · `GET /services/Public_SharedServices/pubAdministrativeBoundaries/MapServer/0/query` · passed 3/3 live tests, ~446 ms

Official municipal boundary for the City of Beaverton, Oregon. Includes a polygon layer with boundary attributes for local mapping and administrative reference.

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
  "action": "government.usgis_gisweb_beavert_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Beaverton Street Maintenance (City of Beaverton)

`government.usgis_gisweb_beavert_top3.get` · `GET /services/Public_SharedServices/pubStreetsPlan/FeatureServer/0/query` · passed 3/3 live tests, ~3711 ms

City of Beaverton street maintenance network with roadway responsibility, status, and condition information for municipal transportation management.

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
  "action": "government.usgis_gisweb_beavert_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.beavertonoregon.gov.


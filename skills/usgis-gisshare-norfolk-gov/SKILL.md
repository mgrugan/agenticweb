# City of Norfolk GIS Bureau

Public records and map data published by City of Norfolk GIS Bureau in the United States: Parcel Boundaries, CBPA, Water.

- **Category:** government
- **Website:** https://gisshare.norfolk.gov/pubserver/rest/services
- **API:** https://gisshare.norfolk.gov/pubserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Norfolk GIS Bureau

`government.usgis_gisshare_norfo_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisshare_norfo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Boundaries (City of Norfolk GIS Bureau)

`government.usgis_gisshare_norfo_top1.get` · `GET /services/OpenData/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Parcel Boundaries, published by City of Norfolk GIS Bureau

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
  "action": "government.usgis_gisshare_norfo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CBPA (City of Norfolk GIS Bureau)

`government.usgis_gisshare_norfo_top2.get` · `GET /services/OpenData/Planning/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

This dataset contains polygon features representing the Chesapeake Bay Preservation Areas.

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
  "action": "government.usgis_gisshare_norfo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water (City of Norfolk GIS Bureau)

`government.usgis_gisshare_norfo_top3.get` · `GET /services/OpenData/Environmental/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

This dataset contains polygon features of water bodies in the City of Norfolk.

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
  "action": "government.usgis_gisshare_norfo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisshare.norfolk.gov.


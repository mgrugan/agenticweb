# maps.dotd.la.gov

Public records and map data published by maps.dotd.la.gov in the United States: Census Congressional Districts, Urban Area Review.

- **Category:** government
- **Website:** https://maps.dotd.la.gov/topo/rest/services
- **API:** https://maps.dotd.la.gov/topo/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.dotd.la.gov

`government.usgis_maps_dotd_la_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_dotd_la_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Census Congressional Districts (maps.dotd.la.gov)

`government.usgis_maps_dotd_la_top1.get` · `GET /services/OpenData/Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~439 ms

U.S. Census Congressional District boundaries for the State of Louisiana.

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
  "action": "government.usgis_maps_dotd_la_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Urban Area Review (maps.dotd.la.gov)

`government.usgis_maps_dotd_la_top2.get` · `GET /services/FHWAUrbanArea/UrbanAreaReview/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Urban Area review for FHWA and DOTD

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
  "action": "government.usgis_maps_dotd_la_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.dotd.la.gov.


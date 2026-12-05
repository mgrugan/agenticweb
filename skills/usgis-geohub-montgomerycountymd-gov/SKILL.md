# geohub.montgomerycountymd.gov

Public records and map data published by geohub.montgomerycountymd.gov in the United States: Montgomery County Boundary, Enterprise Zones.

- **Category:** government
- **Website:** https://geohub.montgomerycountymd.gov/mapping1/rest/services
- **API:** https://geohub.montgomerycountymd.gov/mapping1/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geohub.montgomerycountymd.gov

`government.usgis_geohub_montgom_services.list` · `GET /services` · passed 3/3 live tests, ~750 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geohub_montgom_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montgomery County Boundary (geohub.montgomerycountymd.gov)

`government.usgis_geohub_montgom_top1.get` · `GET /services/Boundaries/Montgomery_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

This dataset represents the official administrative boundary for Montgomery County, Maryland.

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
  "action": "government.usgis_geohub_montgom_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zones (geohub.montgomerycountymd.gov)

`government.usgis_geohub_montgom_top2.get` · `GET /services/Boundaries/Enterprise_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

This layer represents designated Enterprise Zone boundaries for Burtonsville/Briggs Chaney and Olde Towne in Montgomery County, Maryland.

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
  "action": "government.usgis_geohub_montgom_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geohub.montgomerycountymd.gov.


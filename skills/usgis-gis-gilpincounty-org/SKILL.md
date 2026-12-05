# gis.gilpincounty.org

Public records and map data published by gis.gilpincounty.org in the United States: Legacy Tax Parcels of Gilpin County Colorado, Public Lands of Gilpin County Colorado, Zoning Districts of Gilpin County Colorado.

- **Category:** government
- **Website:** https://gis.gilpincounty.org/server/rest/services
- **API:** https://gis.gilpincounty.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.gilpincounty.org

`government.usgis_gis_gilpincoun_services.list` · `GET /services` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_gilpincoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Legacy Tax Parcels of Gilpin County Colorado (gis.gilpincounty.org)

`government.usgis_gis_gilpincoun_top1.get` · `GET /services/Hosted/Legacy_Tax_Parcels_of_Gilpin_County_Colorado/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Parcels of Gilpin County, Colorado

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
  "action": "government.usgis_gis_gilpincoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Lands of Gilpin County Colorado (gis.gilpincounty.org)

`government.usgis_gis_gilpincoun_top2.get` · `GET /services/Hosted/Public_Lands_of_Gilpin_County_Colorado/FeatureServer/18/query` · passed 3/3 live tests, ~104 ms

Public lands of Gilpin County Colorado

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
  "action": "government.usgis_gis_gilpincoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts of Gilpin County Colorado (gis.gilpincounty.org)

`government.usgis_gis_gilpincoun_top3.get` · `GET /services/Hosted/Zoning_Districts_of_Gilpin_County_Colorado/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Zoning Districts of Gilpin County, Colorado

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
  "action": "government.usgis_gis_gilpincoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.gilpincounty.org.


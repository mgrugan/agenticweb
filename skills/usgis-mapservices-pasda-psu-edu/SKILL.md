# Pennsylvania Department of Transportation

Public records and map data published by Pennsylvania Department of Transportation in the United States: PennDOT MunicipalLine, Municipal Boundaries, Adams County Parcels.

- **Category:** government
- **Website:** https://mapservices.pasda.psu.edu/server/rest/services
- **API:** https://mapservices.pasda.psu.edu/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Department of Transporta…

`government.usgis_mapservices_pa_services.list` · `GET /services` · passed 3/3 live tests, ~47 ms

List the map data services published by Pennsylvania Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapservices_pa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PennDOT MunicipalLine (Pennsylvania Department of Transportation)

`government.usgis_mapservices_pa_top1.get` · `GET /services/pasda/PennDOT/MapServer/0/query` · passed 3/3 live tests, ~69 ms

PennDOT MunicipalLine, published by Pennsylvania Department of Transportation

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
  "action": "government.usgis_mapservices_pa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Boundaries (Pennsylvania Department of Transportation)

`government.usgis_mapservices_pa_top2.get` · `GET /services/pasda/YorkCounty/MapServer/0/query` · passed 3/3 live tests, ~97 ms

Live layer of Municipal Boundaries from the York County Planning Commission.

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
  "action": "government.usgis_mapservices_pa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Adams County Parcels (Pennsylvania Department of Transportation)

`government.usgis_mapservices_pa_top3.get` · `GET /services/pasda/AdamsCounty/MapServer/0/query` · passed 3/3 live tests, ~49 ms

Tax parcel polygons in Adams County, Pennsylvania.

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
  "action": "government.usgis_mapservices_pa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapservices.pasda.psu.edu.


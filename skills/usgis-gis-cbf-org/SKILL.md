# gis.cbf.org

Public records and map data published by gis.cbf.org in the United States: Chesapeake Bay Watershed States (Land), Congressional Districts - 117th Congress.

- **Category:** government
- **Website:** https://gis.cbf.org/arcgis/rest/services
- **API:** https://gis.cbf.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cbf.org

`government.usgis_gis_cbf_services.list` · `GET /services` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cbf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Chesapeake Bay Watershed States (Land) (gis.cbf.org)

`government.usgis_gis_cbf_top1.get` · `GET /services/Boundaries/ChesapeakeBayWatershed_States/MapServer/0/query` · passed 3/3 live tests, ~1815 ms

Bay states (Maryland, Virginia, Delaware, West Virginia, Pennsylvania, New York) and Washington D.C., with Chesapeake Bay boundary; use this data layer if you want to show watershed states and the outline of the Chesapeake Bay.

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
  "action": "government.usgis_gis_cbf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Congressional Districts - 117th Congress (gis.cbf.org)

`government.usgis_gis_cbf_top2.get` · `GET /services/Boundaries/CongressionalDistricts_117thCongress/MapServer/0/query` · passed 3/3 live tests, ~1140 ms

Boundaries and representative information for the 117th Congress; includes all Chesapeake Bay watershed states and Washington D.C.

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
  "action": "government.usgis_gis_cbf_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cbf.org.


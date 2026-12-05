# Oklahoma Department of Environmental Quality

Public records and map data published by Oklahoma Department of Environmental Quality in the United States: County - County, Places - Cities and Towns, AirWeb - Air Monitoring Sites.

- **Category:** government
- **Website:** https://gis.deq.ok.gov/server/rest/services
- **API:** https://gis.deq.ok.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Department of Environmental …

`government.usgis_gis_deq_ok_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

List the map data services published by Oklahoma Department of Environmental Quality

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_deq_ok_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County - County (Oklahoma Department of Environmental Quality)

`government.usgis_gis_deq_ok_top1.get` · `GET /services/County/MapServer/0/query` · passed 3/3 live tests, ~687 ms

County - County, published by Oklahoma Department of Environmental Quality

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
  "action": "government.usgis_gis_deq_ok_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Places - Cities and Towns (Oklahoma Department of Environmental Quality)

`government.usgis_gis_deq_ok_top2.get` · `GET /services/Places/MapServer/0/query` · passed 3/3 live tests, ~2138 ms

In order for others to use the information in the Census MAF/TIGER database in a geographic information system (GIS) or for other geographic applications, the Census Bureau releases to the public extracts of the database in the form of TIGER/Line Shapefiles.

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
  "action": "government.usgis_gis_deq_ok_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AirWeb - Air Monitoring Sites (Oklahoma Department of Environmental Quality)

`government.usgis_gis_deq_ok_top3.get` · `GET /services/AirWeb/MapServer/0/query` · passed 3/3 live tests, ~150 ms

This data includes all monitoring site locations used by the Oklahoma Department of Environmental Quality to monitor air quality for the State of Oklahoma.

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
  "action": "government.usgis_gis_deq_ok_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.deq.ok.gov.


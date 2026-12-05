# San Antonio River Authority Environmental Sciences Department (ESD)

Public records and map data published by San Antonio River Authority Environmental Sciences Department (ESD) in the United States: Watersheds (by TCEQ segment), The River Authority's Jurisdiction.

- **Category:** government
- **Website:** https://gis.sara-tx.org/ags1/rest/services
- **API:** https://gis.sara-tx.org/ags1/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Antonio River Authority Environme…

`government.usgis_gis_sara_tx_services.list` · `GET /services` · passed 3/3 live tests, ~60 ms

List the map data services published by San Antonio River Authority Environmental Sciences Department (ESD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sara_tx_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Watersheds (by TCEQ segment) (San Antonio River Authority Environmental Scien…

`government.usgis_gis_sara_tx_top1.get` · `GET /services/SARA_ESD/esd_tceq_segment_watersheds/MapServer/0/query` · passed 3/3 live tests, ~289 ms

Polygon of watersheds within the San Antonio River Basin - segmented base off of TCEQ delineation.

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
  "action": "government.usgis_gis_sara_tx_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### The River Authority's Jurisdiction (San Antonio River Authority Environmental…

`government.usgis_gis_sara_tx_top2.get` · `GET /services/FW_Political/political_sara_jurisdiction/FeatureServer/1/query` · passed 3/3 live tests, ~833 ms

This layer represents the River Authority's jurisdiction. It consists of 4 counties: Bexar, Wilson, Karnes, Goliad.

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
  "action": "government.usgis_gis_sara_tx_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.sara-tx.org.


# Lewis and Clark County / City of Helena GIS office

Public records and map data published by Lewis and Clark County / City of Helena GIS office in the United States: Lewis and Clark County Commission Districts, MT Parcels with Condos.

- **Category:** government
- **Website:** https://helenamontanamaps.org/arcgisadp/rest/services
- **API:** https://helenamontanamaps.org/arcgisadp/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lewis and Clark County Commission Districts (Lewis and Clark County / City of…

`government.usgis_helenamontanam_top1.get` · `GET /services/OpenData/ODBoundaries/FeatureServer/1/query` · passed 3/3 live tests, ~1830 ms

District boundaries for the three elected County Commissioners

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
  "action": "government.usgis_helenamontanam_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MT Parcels with Condos (Lewis and Clark County / City of Helena GIS office)

`government.usgis_helenamontanam_top2.get` · `GET /services/OpenData/ODParcels/MapServer/3/query` · passed 3/3 live tests, ~1919 ms

MT Parcels with Condos, published by Lewis and Clark County / City of Helena GIS office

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
  "action": "government.usgis_helenamontanam_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://helenamontanamaps.org.

## Not used

- `/services`: failed live test: HTTP 525


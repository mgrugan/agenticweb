# ags.auroragov.org

Public records and map data published by ags.auroragov.org in the United States: Hundred Block Grid Line, Sharrows, Park and Recreation Facilities.

- **Category:** government
- **Website:** https://ags.auroragov.org/aurora/rest/services
- **API:** https://ags.auroragov.org/aurora/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hundred Block Grid Line (ags.auroragov.org)

`government.usgis_ags_auroragov_top1.get` · `GET /services/OpenData3/MapServer/0/query` · passed 3/3 live tests, ~576 ms

Hundred Block Grid Line, published by ags.auroragov.org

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
  "action": "government.usgis_ags_auroragov_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sharrows (ags.auroragov.org)

`government.usgis_ags_auroragov_top2.get` · `GET /services/OpenData2/MapServer/27/query` · passed 3/3 live tests, ~113 ms

On-street sharrows in the city of Aurora, Colorado.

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
  "action": "government.usgis_ags_auroragov_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park and Recreation Facilities (ags.auroragov.org)

`government.usgis_ags_auroragov_top3.get` · `GET /services/OpenData/MapServer/0/query` · passed 3/3 live tests, ~88 ms

Park recreation facilities within the City of Aurora, Colorado.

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
  "action": "government.usgis_ags_auroragov_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ags.auroragov.org.

## Not used

- `/services`: failed live test: host data-auroraco.opendata.arcgis.com is not on the service allowlist


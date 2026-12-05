# gis.cobbcounty.gov

Public records and map data published by gis.cobbcounty.gov in the United States: Cobb Boundaries FS, Trails, Cobb County Roads FS.

- **Category:** government
- **Website:** https://gis.cobbcounty.gov/gisserver/rest/services
- **API:** https://gis.cobbcounty.gov/gisserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cobbcounty.gov

`government.usgis_gis_cobbcounty_services.list` · `GET /services` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cobbcounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cobb Boundaries FS (gis.cobbcounty.gov)

`government.usgis_gis_cobbcounty_top1.get` · `GET /services/cobbpublic/cobbboundarymapwm/MapServer/0/query` · passed 3/3 live tests, ~69 ms

Cobb County, Georgia boundaries: County, City Commissioner Districts, State Senate & House Districts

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
  "action": "government.usgis_gis_cobbcounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trails (gis.cobbcounty.gov)

`government.usgis_gis_cobbcounty_top2.get` · `GET /services/openData/opendatatrailswm/MapServer/0/query` · passed 3/3 live tests, ~101 ms

Trails, published by gis.cobbcounty.gov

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
  "action": "government.usgis_gis_cobbcounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cobb County Roads FS (gis.cobbcounty.gov)

`government.usgis_gis_cobbcounty_top3.get` · `GET /services/openData/OpenDataCobbRoadsPublic/MapServer/0/query` · passed 3/3 live tests, ~203 ms

Cobb County, Georgia. Road centerline features. Updated Daily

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
  "action": "government.usgis_gis_cobbcounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cobbcounty.gov.


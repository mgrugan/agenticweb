# wcgisweb.washoecounty.us

Public records and map data published by wcgisweb.washoecounty.us in the United States: ROV POLL PLACES PUBLIC, Reno City Limits.

- **Category:** government
- **Website:** https://wcgisweb.washoecounty.us/arcgis/rest/services
- **API:** https://wcgisweb.washoecounty.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by wcgisweb.washoecounty.us

`government.usgis_wcgisweb_washo_services.list` · `GET /services` · passed 3/3 live tests, ~1429 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wcgisweb_washo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ROV POLL PLACES PUBLIC (wcgisweb.washoecounty.us)

`government.usgis_wcgisweb_washo_top1.get` · `GET /services/ROV/ROV_POLL_PLACES/MapServer/0/query` · passed 3/3 live tests, ~1903 ms

Election Poll Places updated at an interval appropriate for use on the public facing websites. This item should be updated automatically (verify) through ROV election settings in the Regional Services Dashboard (non-AGOL, internal website).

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
  "action": "government.usgis_wcgisweb_washo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Reno City Limits (wcgisweb.washoecounty.us)

`government.usgis_wcgisweb_washo_top2.get` · `GET /services/OpenData/OpenData/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Reno City Limits, published by wcgisweb.washoecounty.us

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
  "action": "government.usgis_wcgisweb_washo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://wcgisweb.washoecounty.us.


# Henderson, Nevada Business Licences

City of Henderson business licences: business description, address, owner, licence type, status, and issue and expiry dates.

- **Category:** government
- **Website:** https://www.cityofhenderson.com/
- **API:** https://maps.cityofhenderson.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find business licences

`government.us_henderson_nv_busi_licences.get` · `GET /arcgis/rest/services/public/BusLicense/MapServer/4/query` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"CASENUMBER='2022320384'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_henderson_nv_busi_licences.get",
  "inputs": {
    "where": "CASENUMBER='2022320384'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.cityofhenderson.com.


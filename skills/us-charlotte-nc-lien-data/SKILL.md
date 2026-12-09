# Charlotte, North Carolina City Liens

City of Charlotte liens recorded against parcels: lien number and status, customer name, property address, invoice number and date.

- **Category:** government
- **Website:** https://data.charlottenc.gov/
- **API:** https://gis.charlottenc.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find city liens

`government.us_charlotte_nc_lien_liens.get` · `GET /arcgis/rest/services/ODP/FMSLienData/MapServer/0/query` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ParcelID LIKE '03302604%'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_charlotte_nc_lien_liens.get",
  "inputs": {
    "where": "ParcelID LIKE '03302604%'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.charlottenc.gov.


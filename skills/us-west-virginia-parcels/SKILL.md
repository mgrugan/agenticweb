# West Virginia Tax Parcels

West Virginia statewide tax parcels: owner, physical address, legal description, county and district.

- **Category:** government
- **Website:** https://www.mapwv.gov/parcel/
- **API:** https://services.wvgis.wvu.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find West Virginia parcels

`government.us_west_virginia_par_property_tax.get` · `GET /arcgis/rest/services/Planning_Cadastre/WV_Parcels/MapServer/0/query` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"CleanParcelID='01010001000100000000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_west_virginia_par_property_tax.get",
  "inputs": {
    "where": "CleanParcelID='01010001000100000000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.mapwv.gov.


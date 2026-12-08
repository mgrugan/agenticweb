# Mecklenburg County Tax-Exempt Parcels

Mecklenburg County (Charlotte) parcels with a property tax exemption: exemption type, amount taken off, tax year and approval year.

- **Category:** government
- **Website:** https://maps.mecknc.gov/openmapping/
- **API:** https://meckgis.mecklenburgcountync.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Property tax exemption for a parcel

`government.us_mecklenburg_tax_e_property_tax.get` · `GET /server/rest/services/ExemptParcels/MapServer/0/query` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parcels_py_pid='21726178'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_mecklenburg_tax_e_property_tax.get",
  "inputs": {
    "where": "parcels_py_pid='21726178'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.mecknc.gov.


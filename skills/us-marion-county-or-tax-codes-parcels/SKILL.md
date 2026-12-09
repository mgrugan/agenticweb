# Marion County, Oregon Tax Codes and Parcels

Marion County (Salem) tax code areas listing every taxing district in each code, and parcels with real market value, assessed value and sale price.

- **Category:** government
- **Website:** https://www.co.marion.or.us/AO
- **API:** https://gis.co.marion.or.us
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Taxing districts that make up a tax code area

`government.us_marion_county_or_property_tax.get` · `GET /arcgis/rest/services/Public/TaxDistricts/MapServer/10/query` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TAXCODE='15610'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_marion_county_or_property_tax.get",
  "inputs": {
    "where": "TAXCODE='15610'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find Marion County parcels

`government.us_marion_county_or_property_tax2.get` · `GET /arcgis/rest/services/Public/Parcels/MapServer/0/query` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TAXLOT='031W32A000100'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_marion_county_or_property_tax2.get",
  "inputs": {
    "where": "TAXLOT='031W32A000100'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.co.marion.or.us.
Forms found: 3 (0 search).


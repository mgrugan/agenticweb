# New Jersey Parcels and Urban Enterprise Zones

New Jersey's statewide parcel and MOD-IV tax list: owner, property class, land and improvement value, net taxable value, last year's tax and sale price. Also the Urban Enterprise Zone list for reduced sales tax.

- **Category:** government
- **Website:** https://njogis-newjersey.opendata.arcgis.com/
- **API:** https://maps.nj.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find New Jersey parcels on the tax list

`government.us_new_jersey_parcel_property_tax.get` · `GET /arcgis/rest/services/Framework/Cadastral/MapServer/0/query` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PAMS_PIN='2001_1205_6'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_new_jersey_parcel_property_tax.get",
  "inputs": {
    "where": "PAMS_PIN='2001_1205_6'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Jersey Urban Enterprise Zones

`government.us_new_jersey_parcel_tax_incentives.get` · `GET /arcgis/rest/services/Applications/DCA_UEZ/MapServer/0/query` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"UEZ_NAME='THE WILDWOODS'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_new_jersey_parcel_tax_incentives.get",
  "inputs": {
    "where": "UEZ_NAME='THE WILDWOODS'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://njogis-newjersey.opendata.arcgis.com.


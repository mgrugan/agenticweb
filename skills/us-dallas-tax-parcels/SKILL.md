# Dallas Tax Parcels

Dallas appraisal district parcels inside the City of Dallas: account, taxpayer name and address, property class, business name and total exemptions.

- **Category:** government
- **Website:** https://gisservices-dallasgis.opendata.arcgis.com/
- **API:** https://gis.dallascityhall.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Dallas tax parcels

`government.us_dallas_tax_parcel_property_tax.get` · `GET /arcgis/rest/services/Basemap/DallasTaxParcels/MapServer/0/query` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ACCT='60210500000110000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dallas_tax_parcel_property_tax.get",
  "inputs": {
    "where": "ACCT='60210500000110000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://gisservices-dallasgis.opendata.arcgis.com.


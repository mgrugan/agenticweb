# DuPage County, Illinois Real Estate Parcels

DuPage County parcels with tax billing data: billing name and address, tax code, billed value, tax rate, tax amount and every taxing district on the parcel.

- **Category:** government
- **Website:** https://gisdata-dupage.opendata.arcgis.com/
- **API:** https://gis.dupageco.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find DuPage County parcels with tax bill data

`government.us_dupage_county_il_property_tax.get` · `GET /arcgis/rest/services/DuPage_County_IL/ParcelsWithRealEstateCC/MapServer/0/query` · passed 3/3 live tests, ~2611 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PIN='0615117021'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dupage_county_il_property_tax.get",
  "inputs": {
    "where": "PIN='0615117021'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://gisdata-dupage.opendata.arcgis.com.


# Grant County, Washington Parcel Sales

Recorded property sales in Grant County, Washington: sale date, price, deed type, seller and excise affidavit number.

- **Category:** government
- **Website:** https://www.grantcountywa.gov/
- **API:** https://services2.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find recorded property sales

`government.us_arcgis_grant_coun_property_sales.get` · `GET /hQZvdtFxRzJpMtdS/arcgis/rest/services/Parcel_Sales/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PARCELNUMBER='130200024'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_grant_coun_property_sales.get",
  "inputs": {
    "where": "PARCELNUMBER='130200024'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.grantcountywa.gov.
Forms found: 1 (0 search).


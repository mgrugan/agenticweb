# Tennessee Local Sales Tax Rates

Tennessee Department of Revenue local sales tax rate by county and city.

- **Category:** government
- **Website:** https://www.tn.gov/revenue/taxes/sales-and-use-tax/local-sales-tax-and-single-article.html
- **API:** https://tnmap.tn.gov
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Local sales tax rate for a Tennessee county

`government.us_tennessee_sales_t_sales_tax.get` · `GET /arcgis/rest/services/COMMUNITY/REVENUE_TAX_RATE_BOUNDARIES/MapServer/0/query` · passed 3/3 live tests, ~1174 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"COUNTY='COCKE'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `20` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_tennessee_sales_t_sales_tax.get",
  "inputs": {
    "where": "COUNTY='COCKE'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 20,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.tn.gov.


# Maryland Property Sales and Incentive Zones

Maryland State Department of Assessments and Taxation property sales and assessments by account, plus the state's enterprise zone list for tax credits.

- **Category:** government
- **Website:** https://data.imap.maryland.gov/
- **API:** https://mdgeodata.md.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Maryland property sale and assessment by account

`government.us_maryland_property_property_sales.get` · `GET /imap/rest/services/PlanningCadastre/MD_PropertySales/MapServer/0/query` · passed 3/3 live tests, ~1277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ACCTID='0101088920'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_maryland_property_property_sales.get",
  "inputs": {
    "where": "ACCTID='0101088920'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Maryland enterprise zones

`government.us_maryland_property_tax_incentives.get` · `GET /imap/rest/services/BusinessEconomy/MD_IncentiveZones/FeatureServer/4/query` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"city='Oakland'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_maryland_property_tax_incentives.get",
  "inputs": {
    "where": "city='Oakland'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.imap.maryland.gov.


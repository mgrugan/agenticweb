# South Africa Municipal Money

National Treasury's audited and budgeted finances of every South African municipality: income and expenditure, balance sheet, cash flow and audit opinions.

- **Category:** government
- **Website:** https://municipaldata.treasury.gov.za/docs
- **API:** https://municipaldata.treasury.gov.za
- **robots.txt:** 1 rules apply, crawl delay 120s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the available data sets

`government.south_africa_municip_municipal_finance.list` · `GET /api/cubes` · passed 3/3 live tests, ~1017 ms

Example:

```json
{
  "action": "government.south_africa_municip_municipal_finance.list",
  "inputs": {}
}
```

### Financial line items for a municipality

`government.south_africa_municip_municipal_finance.get` · `GET /api/cubes/{cube}/facts` · passed 3/3 live tests, ~1438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cube` | yes | string | `"incexp"` |
| `cut` | yes | string | `"demarcation.code:CPT"` |
| `pagesize` | yes | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.south_africa_municip_municipal_finance.get",
  "inputs": {
    "cube": "incexp",
    "cut": "demarcation.code:CPT",
    "pagesize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://municipaldata.treasury.gov.za.


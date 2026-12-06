# OCC Options Market Data

The Options Clearing Corporation's daily figures for US listed options and futures: cleared contract volume totals and stock loan activity for a report date.

- **Category:** finance
- **Website:** https://www.theocc.com/market-data/market-data-reports
- **API:** https://marketdata.theocc.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Total options and futures volume for a date

`finance.us_occ_options_marke_volume.list` · `GET /mdapi/volume-totals` · passed 3/3 live tests, ~261 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `report_date` | yes | string | `"2024-01-03"` |

Example:

```json
{
  "action": "finance.us_occ_options_marke_volume.list",
  "inputs": {
    "report_date": "2024-01-03"
  }
}
```

### Stock loan transactions and balances for a date

`finance.us_occ_options_marke_stock_loan.get` · `GET /mdapi/stock-loan` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `report_date` | yes | string | `"2024-01-03"` |
| `report_type` | yes | string | `"daily"` |

Example:

```json
{
  "action": "finance.us_occ_options_marke_stock_loan.get",
  "inputs": {
    "report_date": "2024-01-03",
    "report_type": "daily"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.theocc.com.


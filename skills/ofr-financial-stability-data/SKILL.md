# OFR Short-Term Funding Monitor

US Office of Financial Research data on short-term funding markets used in liquidity and risk monitoring: repo rates and volumes, SOFR and other reference rates, money-market fund holdings.

- **Category:** finance
- **Website:** https://www.financialresearch.gov/short-term-funding-monitor/api/
- **API:** https://data.financialresearch.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Daily values of one data series

`finance.ofr_financial_stabil_rates.list` · `GET /v1/series/timeseries` · passed 3/3 live tests, ~539 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `mnemonic` | yes | string | `"FNYR-SOFR-A"` |
| `start_date` | no | string |  |

Example:

```json
{
  "action": "finance.ofr_financial_stabil_rates.list",
  "inputs": {
    "mnemonic": "FNYR-SOFR-A"
  }
}
```

### Series available in a dataset, with their codes

`finance.ofr_financial_stabil_rates2.list` · `GET /v1/metadata/mnemonics` · passed 3/3 live tests, ~409 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"fnyr"` |

Example:

```json
{
  "action": "finance.ofr_financial_stabil_rates2.list",
  "inputs": {
    "dataset": "fnyr"
  }
}
```

### Search series by keyword

`finance.ofr_financial_stabil_rates.search` · `GET /v1/metadata/search` · passed 3/3 live tests, ~1021 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"repo*"` |

Example:

```json
{
  "action": "finance.ofr_financial_stabil_rates.search",
  "inputs": {
    "query": "repo*"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.financialresearch.gov.
Forms found: 6 (3 search).


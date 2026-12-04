# Banco de Portugal BPstat

Bank of Portugal statistics: browse statistical domains, find a series and read its latest observations (interest rates, exchange rates, balance sheet data).

- **Category:** finance
- **Website:** https://bpstat.bportugal.pt/data/docs
- **API:** https://bpstat.bportugal.pt
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List statistical domains

`finance.banco_portugal_bpsta_series.list` · `GET /data/v1/domains/` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string | `"EN"` |

Example:

```json
{
  "action": "finance.banco_portugal_bpsta_series.list",
  "inputs": {
    "lang": "EN"
  }
}
```

### Describe one or more series

`finance.banco_portugal_bpsta_series2.list` · `GET /data/v1/series/` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series_ids` | yes | string | `"12559649"` |
| `lang` | yes | string | `"EN"` |

Example:

```json
{
  "action": "finance.banco_portugal_bpsta_series2.list",
  "inputs": {
    "series_ids": "12559649",
    "lang": "EN"
  }
}
```

### Read observations of series in a dataset

`finance.banco_portugal_bpsta_series.get` · `GET /data/v1/domains/{domain_id}/datasets/{dataset_id}/` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain_id` | yes | integer | `19` |
| `dataset_id` | yes | string | `"d5bf6198a39f1e77b0d14dda97103de0"` |
| `series_ids` | yes | string | `"12559649"` |
| `obs_last_n` | no | integer |  |
| `lang` | yes | string | `"EN"` |

Example:

```json
{
  "action": "finance.banco_portugal_bpsta_series.get",
  "inputs": {
    "domain_id": 19,
    "dataset_id": "d5bf6198a39f1e77b0d14dda97103de0",
    "series_ids": "12559649",
    "lang": "EN"
  }
}
```

## Site map

Crawled 1 page(s) on https://bpstat.bportugal.pt.


# fiscalfocus.pittsburghpa.gov

Open data published by fiscalfocus.pittsburghpa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://fiscalfocus.pittsburghpa.gov
- **API:** https://fiscalfocus.pittsburghpa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Checkbook Data

`government.fiscalfocus_pittsbur_top1.get` · `GET /resource/t8t2-4b5n.json` · passed 3/3 live tests, ~930 ms

Example:

```json
{
  "action": "government.fiscalfocus_pittsbur_top1.get",
  "inputs": {}
}
```

### FFP Payroll 2019

`government.fiscalfocus_pittsbur_top3.get` · `GET /resource/tjuk-45tm.json` · passed 3/3 live tests, ~1292 ms

City Payroll from 2017

Example:

```json
{
  "action": "government.fiscalfocus_pittsbur_top3.get",
  "inputs": {}
}
```

### New Revenue Budget

`government.fiscalfocus_pittsbur_top4.get` · `GET /resource/mk7i-weg4.json` · passed 3/3 live tests, ~625 ms

Example:

```json
{
  "action": "government.fiscalfocus_pittsbur_top4.get",
  "inputs": {}
}
```

### Search the datasets published on fiscalfocus.pittsburghpa.gov

`government.fiscalfocus_pittsbur_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"fiscalfocus.pittsburghpa.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.fiscalfocus_pittsbur_datasets.search",
  "inputs": {
    "domains": "fiscalfocus.pittsburghpa.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://fiscalfocus.pittsburghpa.gov.
Forms found: 2 (2 search).
OpenSearch: https://fiscalfocus.pittsburghpa.gov/opensearch.xml

## Not used

- `/resource/f3ui-3zxw.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: timeout


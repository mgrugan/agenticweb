# data.sonomacounty.ca.gov

Open data published by data.sonomacounty.ca.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.sonomacounty.ca.gov
- **API:** https://data.sonomacounty.ca.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Salary Steps by Job Classification

`government.data_sonomacounty_ca_top3.get` · `GET /resource/t7x3-ntip.json` · passed 3/3 live tests, ~369 ms

Current salary steps (A Step - I Step) and unit designations for all job classifications.

Example:

```json
{
  "action": "government.data_sonomacounty_ca_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.sonomacounty.ca.gov

`government.data_sonomacounty_ca_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~223 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.sonomacounty.ca.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sonomacounty_ca_datasets.search",
  "inputs": {
    "domains": "data.sonomacounty.ca.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.sonomacounty.ca.gov.
Forms found: 3 (3 search).
OpenSearch: https://data.sonomacounty.ca.gov/opensearch.xml

## Not used

- `/resource/3rsj-iche.json`: failed live test: empty list
- `/resource/f6uf-eqmk.json`: failed live test: empty list
- `/resource/bpq8-s7gr.json`: failed live test: empty list
- `/resource/{dataset_id}.json`: failed live test: empty list


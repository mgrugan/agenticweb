# data.edmonton.ca

Open data published by data.edmonton.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.edmonton.ca
- **API:** https://data.edmonton.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### City of Edmonton - Business Licences

`government.data_edmonton_ca_dat_top3.get` · `GET /resource/qhi4-bdpu.json` · passed 3/3 live tests, ~733 ms

A list of businesses with a valid licence to operate in Edmonton.

Example:

```json
{
  "action": "government.data_edmonton_ca_dat_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.edmonton.ca

`government.data_edmonton_ca_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.edmonton.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_edmonton_ca_dat_datasets.search",
  "inputs": {
    "domains": "data.edmonton.ca",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.edmonton.ca.
Forms found: 2 (2 search).
OpenSearch: https://data.edmonton.ca/opensearch.xml

## Not used

- `/resource/24uj-dj8v.json`: failed live test: response exceeds 1000000 bytes
- `/resource/q7d6-ambg.json`: failed live test: timeout
- `/resource/8pdx-hfxi.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


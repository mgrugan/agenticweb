# data.oregon.gov

Open data published by data.oregon.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.oregon.gov
- **API:** https://data.oregon.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active Businesses - ALL

`government.data_oregon_data_top1.get` · `GET /resource/tckn-sxa6.json` · passed 3/3 live tests, ~1005 ms

All Active businesses - Principal Place of Business address, Mailing address, Registered Agent, Authorized Representative.

Example:

```json
{
  "action": "government.data_oregon_data_top1.get",
  "inputs": {}
}
```

### Active Trademark Registrations

`government.data_oregon_data_top2.get` · `GET /resource/ny3n-dx3v.json` · passed 3/3 live tests, ~619 ms

List of trademark registrations that are active on the record of the Secretary of State Corporation Division as of the end of the previous month. A trade or service mark identifies goods or services made or sold by a person to distinguish​ them from goods or services made or sold by others. It can consist of words, names, symbols, devices or any combination thereof. The mark m…

Example:

```json
{
  "action": "government.data_oregon_data_top2.get",
  "inputs": {}
}
```

### Active Notaries

`government.data_oregon_data_top3.get` · `GET /resource/j2pk-zk6z.json` · passed 3/3 live tests, ~312 ms

List of current active Notaries

Example:

```json
{
  "action": "government.data_oregon_data_top3.get",
  "inputs": {}
}
```

### Salaries of State Agencies - Multi-Year Report

`government.data_oregon_data_top4.get` · `GET /resource/4cmg-5yp4.json` · passed 3/3 live tests, ~246 ms

This is a multi-year state agency salary report. To learn more about state salaries visit the Oregon Transparency Program website. https://www.oregon.gov/transparency/Pages/index.aspx. To learn more about state jobs and salaries visit https://www.oregon.gov/das/hr/pages/index.aspx.

Example:

```json
{
  "action": "government.data_oregon_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.oregon.gov

`government.data_oregon_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.oregon.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_oregon_data_datasets.search",
  "inputs": {
    "domains": "data.oregon.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.oregon.gov

`government.data_oregon_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~407 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"tckn-sxa6"` |

Example:

```json
{
  "action": "government.data_oregon_data_rows.get",
  "inputs": {
    "dataset_id": "tckn-sxa6"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.oregon.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.oregon.gov/opensearch.xml


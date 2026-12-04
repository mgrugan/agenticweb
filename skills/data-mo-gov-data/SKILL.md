# data.mo.gov

Open data published by data.mo.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.mo.gov
- **API:** https://data.mo.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Solicitor Product List with Assigned Wholesaler

`government.data_mo_data_top1.get` · `GET /resource/gfq7-aa86.json` · passed 3/3 live tests, ~1677 ms

Active list of products sold by the associated solicitor to the wholesaler.

Example:

```json
{
  "action": "government.data_mo_data_top1.get",
  "inputs": {}
}
```

### Missouri Active Alcohol License Data

`government.data_mo_data_top2.get` · `GET /resource/yyhn-562y.json` · passed 3/3 live tests, ~515 ms

Current license information of businesses involved in the manufacture, shipping, and/or sale of alcohol in the State of Missouri

Example:

```json
{
  "action": "government.data_mo_data_top2.get",
  "inputs": {}
}
```

### Missouri Beer, Wine and Liquor Wholesaler List with Zip Code

`government.data_mo_data_top3.get` · `GET /resource/fkt2-8smh.json` · passed 3/3 live tests, ~226 ms

Listing of current Missouri beer, wine and liquor wholesalers with their associated zip codes. This listing is updated daily.

Example:

```json
{
  "action": "government.data_mo_data_top3.get",
  "inputs": {}
}
```

### Child Support Lien List

`government.data_mo_data_top4.get` · `GET /resource/7t5a-79ri.json` · passed 3/3 live tests, ~181 ms

Example:

```json
{
  "action": "government.data_mo_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.mo.gov

`government.data_mo_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.mo.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_mo_data_datasets.search",
  "inputs": {
    "domains": "data.mo.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.mo.gov

`government.data_mo_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~772 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"gfq7-aa86"` |

Example:

```json
{
  "action": "government.data_mo_data_rows.get",
  "inputs": {
    "dataset_id": "gfq7-aa86"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.mo.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.mo.gov/opensearch.xml


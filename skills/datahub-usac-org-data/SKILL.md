# datahub.usac.org

Open data published by datahub.usac.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datahub.usac.org
- **API:** https://datahub.usac.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### High Cost Disbursements

`government.datahub_usac_data_top2.get` · `GET /resource/w6qn-gx72.json` · passed 3/3 live tests, ~2293 ms

This dataset provides information about total dollar amounts disbursed by month and year to Eligible Telecommunication Carriers (ETCs) participating in the High Cost Program. The tool displays data for the current year and the previous 10 years. For older data, please email hcquestions@usac.org.

Example:

```json
{
  "action": "government.datahub_usac_data_top2.get",
  "inputs": {}
}
```

### Lifeline Companies Near Me

`government.datahub_usac_data_top3.get` · `GET /resource/kjtb-4uf7.json` · passed 3/3 live tests, ~295 ms

This dataset provides the information of all the carriers providing Lifeline service, their customer service number, service type, state, and URL. The purpose of this dataset is to provide the most accurate list of carriers providing service in a particular area within a given state, through the use of zip codes. To ensure that this data is up-to-date and accurate, it is refre…

Example:

```json
{
  "action": "government.datahub_usac_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on datahub.usac.org

`government.datahub_usac_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datahub.usac.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datahub_usac_data_datasets.search",
  "inputs": {
    "domains": "datahub.usac.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://datahub.usac.org.
Forms found: 2 (2 search).
OpenSearch: https://datahub.usac.org/opensearch.xml

## Not used

- `/resource/jp7a-89nd.json`: failed live test: response exceeds 1000000 bytes
- `/resource/qdmp-ygft.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


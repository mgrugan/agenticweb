# data.permits.performance.gov

Open data published by data.permits.performance.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.permits.performance.gov
- **API:** https://data.permits.performance.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### FAA Categorical Exclusions

`government.data_permits_perform_top2.get` · `GET /resource/mmij-mm9x.json` · passed 3/3 live tests, ~513 ms

The Department of Transportation is expanding functionality on the Permitting Dashboard by providing information on Operating Administration projects advanced through Categorical Exclusions (CEs). Providing this further transparency into the decision-making process will allow stakeholders to better understand which projects already qualify for CEs, and provide practitioners wi…

Example:

```json
{
  "action": "government.data_permits_perform_top2.get",
  "inputs": {}
}
```

### MARAD Categorical Exclusions

`government.data_permits_perform_top3.get` · `GET /resource/yqhn-gasu.json` · passed 3/3 live tests, ~1272 ms

The Department of Transportation is expanding functionality on the Permitting Dashboard by providing information on Operating Administration projects advanced through Categorical Exclusions (CEs). Providing this further transparency into the decision-making process will allow stakeholders to better understand which projects already qualify for CEs, and provide practitioners wi…

Example:

```json
{
  "action": "government.data_permits_perform_top3.get",
  "inputs": {}
}
```

### FHWA Categorical Exclusions

`government.data_permits_perform_top4.get` · `GET /resource/962b-fy5p.json` · passed 3/3 live tests, ~985 ms

The Department of Transportation is expanding functionality on the Permitting Dashboard by providing information on Operating Administration projects advanced through Categorical Exclusions (CEs). Providing this further transparency into the decision-making process will allow stakeholders to better understand which projects already qualify for CEs, and provide practitioners wi…

Example:

```json
{
  "action": "government.data_permits_perform_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.permits.performance.gov

`government.data_permits_perform_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1618 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.permits.performance.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_permits_perform_datasets.search",
  "inputs": {
    "domains": "data.permits.performance.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.permits.performance.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.permits.performance.gov/opensearch.xml

## Not used

- `/resource/mcm3-xbid.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


# performance.cookcountyil.gov

Open data published by performance.cookcountyil.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.cookcountyil.gov
- **API:** https://performance.cookcountyil.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### EPA - Air Quality

`government.performance_cookcoun_top1.get` · `GET /resource/74m2-e6ax.json` · passed 3/3 live tests, ~1260 ms

Example:

```json
{
  "action": "government.performance_cookcoun_top1.get",
  "inputs": {}
}
```

### ACS - Population by Race

`government.performance_cookcoun_top2.get` · `GET /resource/76zv-hit6.json` · passed 3/3 live tests, ~2149 ms

American Community Survey 5-Year Estimates, 2010–2017

Example:

```json
{
  "action": "government.performance_cookcoun_top2.get",
  "inputs": {}
}
```

### JAC - Monthly CCDOC Population

`government.performance_cookcoun_top3.get` · `GET /resource/ynrw-nv7c.json` · passed 3/3 live tests, ~1495 ms

This dataset measures the total of detainees in the Cook County Jail, also known as the "behind the wall" population. This is a monthly average generated from daily population totals provided in a daily public report by the Cook County Sheriff.

Example:

```json
{
  "action": "government.performance_cookcoun_top3.get",
  "inputs": {}
}
```

### Medical Examiner Archive URL Import

`government.performance_cookcoun_top4.get` · `GET /resource/76gh-xye3.json` · passed 3/3 live tests, ~1073 ms

This contains information about deaths that occurred in Cook County that were under the Medical Examiner’s jurisdiction. Not all deaths that occur in Cook County are reported to the Medical Examiner or fall under the jurisdiction of the Medical Examiner. The Medical Examiner’s Office determines cause and manner of death for those cases that fall under its jurisdiction. Cause o…

Example:

```json
{
  "action": "government.performance_cookcoun_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.cookcountyil.gov

`government.performance_cookcoun_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.cookcountyil.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_cookcoun_datasets.search",
  "inputs": {
    "domains": "performance.cookcountyil.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.cookcountyil.gov

`government.performance_cookcoun_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~237 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"74m2-e6ax"` |

Example:

```json
{
  "action": "government.performance_cookcoun_rows.get",
  "inputs": {
    "dataset_id": "74m2-e6ax"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.cookcountyil.gov.
Forms found: 2 (2 search).
OpenSearch: https://performance.cookcountyil.gov/opensearch.xml


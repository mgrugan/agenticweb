# fusioncenter.nhit.org

Open data published by fusioncenter.nhit.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://fusioncenter.nhit.org
- **API:** https://fusioncenter.nhit.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### CDC - Provisional COVID 19 Death Counts in the United States by County

`government.fusioncenter_nhit_da_top2.get` · `GET /resource/tg9j-vqnx.json` · passed 3/3 live tests, ~388 ms

Provisional count of deaths involving coronavirus disease 2019 (COVID-19) by United States county; geocoding information is currently only available on the state-level.

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top2.get",
  "inputs": {}
}
```

### CMS Medicare Monthly Enrollment Dashboard

`government.fusioncenter_nhit_da_top3.get` · `GET /resource/gtgu-b3f8.json` · passed 3/3 live tests, ~679 ms

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top3.get",
  "inputs": {}
}
```

### DR-4885-MO

`government.fusioncenter_nhit_da_top4.get` · `GET /resource/y2rq-m5rd.json` · passed 3/3 live tests, ~380 ms

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on fusioncenter.nhit.org

`government.fusioncenter_nhit_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"fusioncenter.nhit.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_datasets.search",
  "inputs": {
    "domains": "fusioncenter.nhit.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://fusioncenter.nhit.org.
Forms found: 2 (2 search).

## Not used

- `/resource/au6i-gcx8.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


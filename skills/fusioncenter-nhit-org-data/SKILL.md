# fusioncenter.nhit.org

Open data published by fusioncenter.nhit.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://fusioncenter.nhit.org
- **API:** https://fusioncenter.nhit.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### DR-4728-IL

`government.fusioncenter_nhit_da_top1.get` · `GET /resource/au6i-gcx8.json` · passed 3/3 live tests, ~2637 ms

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top1.get",
  "inputs": {}
}
```

### CDC - Provisional COVID 19 Death Counts in the United States by County

`government.fusioncenter_nhit_da_top2.get` · `GET /resource/tg9j-vqnx.json` · passed 3/3 live tests, ~2367 ms

Provisional count of deaths involving coronavirus disease 2019 (COVID-19) by United States county; geocoding information is currently only available on the state-level.

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top2.get",
  "inputs": {}
}
```

### CMS Medicare Monthly Enrollment Dashboard

`government.fusioncenter_nhit_da_top3.get` · `GET /resource/gtgu-b3f8.json` · passed 3/3 live tests, ~665 ms

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top3.get",
  "inputs": {}
}
```

### DR-4894-Minnesota Chippewa Tribe - Leech Lake Band:IR

`government.fusioncenter_nhit_da_top4.get` · `GET /resource/y2rq-m5rd.json` · passed 3/3 live tests, ~760 ms

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on fusioncenter.nhit.org

`government.fusioncenter_nhit_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~128 ms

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

### Get rows from any dataset on fusioncenter.nhit.org

`government.fusioncenter_nhit_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"au6i-gcx8"` |

Example:

```json
{
  "action": "government.fusioncenter_nhit_da_rows.get",
  "inputs": {
    "dataset_id": "au6i-gcx8"
  }
}
```

## Site map

Crawled 1 page(s) on https://fusioncenter.nhit.org.
Forms found: 2 (2 search).


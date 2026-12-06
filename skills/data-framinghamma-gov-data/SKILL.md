# data.framinghamma.gov

Open data published by data.framinghamma.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.framinghamma.gov
- **API:** https://data.framinghamma.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Building Permits

`government.data_framinghamma_da_top1.get` · `GET /resource/2vzw-yean.json` · passed 3/3 live tests, ~359 ms

Commercial and Residential building permit applications from January 2011 to Jun 30, 2020

Example:

```json
{
  "action": "government.data_framinghamma_da_top1.get",
  "inputs": {}
}
```

### DigSafe Permits

`government.data_framinghamma_da_top2.get` · `GET /resource/tfsg-bfrt.json` · passed 3/3 live tests, ~461 ms

DigSafe excavation tickets issued in Framingham since April 2011 to June 30, 2020

Example:

```json
{
  "action": "government.data_framinghamma_da_top2.get",
  "inputs": {}
}
```

### Unclaimed Payroll Checks

`government.data_framinghamma_da_top3.get` · `GET /resource/9d75-5t5b.json` · passed 3/3 live tests, ~235 ms

Notice of Names of Persons Appearing to be Owners of Checks Issued by the City of Framingham, Which Have Not Been Cashed and are Deemed Abandoned. If your name appears on this list you can submit a claim by contacting the City of Framingham Treasurer/Collector’s office.

Example:

```json
{
  "action": "government.data_framinghamma_da_top3.get",
  "inputs": {}
}
```

### Licensed Dogs

`government.data_framinghamma_da_top4.get` · `GET /resource/imhp-pzm8.json` · passed 3/3 live tests, ~1419 ms

Dogs licensed by the City Clerk's office as of January 1st, 2020

Example:

```json
{
  "action": "government.data_framinghamma_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.framinghamma.gov

`government.data_framinghamma_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.framinghamma.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_framinghamma_da_datasets.search",
  "inputs": {
    "domains": "data.framinghamma.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.framinghamma.gov

`government.data_framinghamma_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~412 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"2vzw-yean"` |

Example:

```json
{
  "action": "government.data_framinghamma_da_rows.get",
  "inputs": {
    "dataset_id": "2vzw-yean"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.framinghamma.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.framinghamma.gov/opensearch.xml


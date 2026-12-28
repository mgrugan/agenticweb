# datacatalog.cookcountyil.gov

Open data published by datacatalog.cookcountyil.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datacatalog.cookcountyil.gov
- **API:** https://datacatalog.cookcountyil.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Medical Examiner Case Archive

`government.datacatalog_cookcoun_top1.get` · `GET /resource/cjeq-bs86.json` · passed 3/3 live tests, ~1212 ms

Effective April 1, 2022, the Cook County Medical Examiner’s Office no longer takes jurisdiction over hospital, nursing home or hospice COVID-19 deaths unless there is another factor that falls within the Office’s jurisdiction. Data continues to be collected for COVID-19 deaths in Cook County on the Illinois Dept. of Public Health COVID-19 dashboard (https://dph.illinois.gov/co…

Example:

```json
{
  "action": "government.datacatalog_cookcoun_top1.get",
  "inputs": {}
}
```

### Employee Payroll

`government.datacatalog_cookcoun_top2.get` · `GET /resource/xu6t-uvny.json` · passed 3/3 live tests, ~971 ms

Employee payroll data for all Cook County employees excluding Forest Preserves, indicating amount of base salary paid to an employee during the County fiscal quarter. Salaries are paid to employees on a bi-weekly basis. Any pay period that extended between quarters will be reported to the quarter of the Pay Period End Date. (e.g. If a Pay Period runs 02/21-03/05, that pay peri…

Example:

```json
{
  "action": "government.datacatalog_cookcoun_top2.get",
  "inputs": {}
}
```

### Procurement - Awarded Contracts & Amendments

`government.datacatalog_cookcoun_top3.get` · `GET /resource/qh8j-6k63.json` · passed 3/3 live tests, ~4175 ms

This dataset contains new contracts and amendments procured by Cook County. This includes approved blanket purchase agreements (BPAs), contract purchase agreements (CPAs), and standard purchase orders (POs). Standard POs from Marketplace orders are excluded. Included amendments may be contract extensions, renewals, increases, decreases, scope changes, or any combination of the…

Example:

```json
{
  "action": "government.datacatalog_cookcoun_top3.get",
  "inputs": {}
}
```

### Sweetened Beverage Distributors Registered with the Cook County Department of…

`government.datacatalog_cookcoun_top4.get` · `GET /resource/fk38-788k.json` · passed 3/3 live tests, ~2070 ms

On October 11, 2017, the Cook County Board repealed the Sweetened Beverage Tax Ordinance, effective December 1, 2017. This dataset is historical and no longer maintained. Disclaimer: This list was last updated on 10/05/2017 and is updated monthly on the website. If up-to-the-minute accuracy is needed, contact us at 312-603-6328. This dataset contains registered Sweetened Bever…

Example:

```json
{
  "action": "government.datacatalog_cookcoun_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datacatalog.cookcountyil.gov

`government.datacatalog_cookcoun_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datacatalog.cookcountyil.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datacatalog_cookcoun_datasets.search",
  "inputs": {
    "domains": "datacatalog.cookcountyil.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datacatalog.cookcountyil.gov

`government.datacatalog_cookcoun_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1990 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"cjeq-bs86"` |

Example:

```json
{
  "action": "government.datacatalog_cookcoun_rows.get",
  "inputs": {
    "dataset_id": "cjeq-bs86"
  }
}
```

## Site map

Crawled 1 page(s) on https://datacatalog.cookcountyil.gov.
Forms found: 2 (2 search).
OpenSearch: https://datacatalog.cookcountyil.gov/opensearch.xml


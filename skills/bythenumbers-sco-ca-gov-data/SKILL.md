# bythenumbers.sco.ca.gov

Open data published by bythenumbers.sco.ca.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://bythenumbers.sco.ca.gov
- **API:** https://bythenumbers.sco.ca.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### CalPERS Supplement - Contracting Agencies' Benefits for Fiscal Years 2002-03 …

`government.bythenumbers_sco_ca_top1.get` · `GET /resource/ew9v-kudu.json` · passed 3/3 live tests, ~430 ms

This dataset compares selected benefits of all the local public agencies that contracted with CalPERS. Agencies are listed alphabetically and include the plan types (miscellaneous or safety) and a five-digit code used for identification by CalPERS of the various benefit formulas.

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_top1.get",
  "inputs": {}
}
```

### Funding Positions of CalPERS Contracting Agencies for Fiscal Years 2002-03 to…

`government.bythenumbers_sco_ca_top2.get` · `GET /resource/4mw7-e9iu.json` · passed 3/3 live tests, ~567 ms

This dataset contains the Actuarial Liabilities, Actuarial Value of Assets, Unfunded Liabilities, and Funding Ratios for each Local Contracting Agency.

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_top2.get",
  "inputs": {}
}
```

### City Expenditures Per Capita

`government.bythenumbers_sco_ca_top3.get` · `GET /resource/ykhf-vfsr.json` · passed 3/3 live tests, ~232 ms

Per capita values are calculated by dividing the estimated population into total expenditures per city, per fiscal year.

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_top3.get",
  "inputs": {}
}
```

### Cities that filed late or failed to file FY 2019-20 FTRs

`government.bythenumbers_sco_ca_top4.get` · `GET /resource/pnjy-ffxq.json` · passed 3/3 live tests, ~136 ms

Cities that filed late or failed to file their Financial Transactions Report with the State Controller's Office for fiscal year 2019-20.

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_top4.get",
  "inputs": {}
}
```

### Search the datasets published on bythenumbers.sco.ca.gov

`government.bythenumbers_sco_ca_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"bythenumbers.sco.ca.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_datasets.search",
  "inputs": {
    "domains": "bythenumbers.sco.ca.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on bythenumbers.sco.ca.gov

`government.bythenumbers_sco_ca_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~512 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ew9v-kudu"` |

Example:

```json
{
  "action": "government.bythenumbers_sco_ca_rows.get",
  "inputs": {
    "dataset_id": "ew9v-kudu"
  }
}
```

## Site map

Crawled 1 page(s) on https://bythenumbers.sco.ca.gov.
Forms found: 2 (2 search).
OpenSearch: https://bythenumbers.sco.ca.gov/opensearch.xml


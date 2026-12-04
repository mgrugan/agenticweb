# data.fultoncountyga.gov

Open data published by data.fultoncountyga.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.fultoncountyga.gov
- **API:** https://data.fultoncountyga.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Election Results

`government.data_fultoncountyga_top1.get` · `GET /resource/y7fy-g8wd.json` · passed 3/3 live tests, ~1057 ms

This data set consists of all Fulton County Election results from April 2012 to present. Included with each record is the race, candidate, precinct, number of election day votes, number of absentee by mail votes, number of advance in person votes, number of provisional votes, total number of votes, name of election, and date of election. This data set is updated after each ele…

Example:

```json
{
  "action": "government.data_fultoncountyga_top1.get",
  "inputs": {}
}
```

### Food Service Inspection Violations

`government.data_fultoncountyga_top2.get` · `GET /resource/56iw-x8kz.json` · passed 3/3 live tests, ~350 ms

This dataset contains violations of the Georgia Department of Public Health's Food Service Rules and Regulations reported by Fulton County Board of Health environmental health specialists during inspections of food service establishments. Violations are identified by the code and abbreviated description of the violated rule as it appears on the inspection report form. In addit…

Example:

```json
{
  "action": "government.data_fultoncountyga_top2.get",
  "inputs": {}
}
```

### Food Service Inspections

`government.data_fultoncountyga_top3.get` · `GET /resource/w896-7wba.json` · passed 3/3 live tests, ~484 ms

This dataset contains records of food service inspections conducted by the Environmental Health Services Division of the the Fulton County Board of Health, which is responsible for the regulation of establishments where food is served to the public within Fulton County. Inspections are conducted for the purpose of assuring proper sanitation practices that minimize hazards from…

Example:

```json
{
  "action": "government.data_fultoncountyga_top3.get",
  "inputs": {}
}
```

### Vendor Payments

`government.data_fultoncountyga_top4.get` · `GET /resource/mxhc-krcg.json` · passed 3/3 live tests, ~942 ms

This dataset consists of a listing of payments made to Fulton County vendors for poducts and services provided to the County. The payment records span the period from January 1, 2014 to present. Included with each payment record is the disbursement date, the department making the payment, the type of service or product, the fund from which the payment is drawn, the payment amo…

Example:

```json
{
  "action": "government.data_fultoncountyga_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.fultoncountyga.gov

`government.data_fultoncountyga_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~873 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.fultoncountyga.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_fultoncountyga_datasets.search",
  "inputs": {
    "domains": "data.fultoncountyga.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.fultoncountyga.gov

`government.data_fultoncountyga_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~422 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"y7fy-g8wd"` |

Example:

```json
{
  "action": "government.data_fultoncountyga_rows.get",
  "inputs": {
    "dataset_id": "y7fy-g8wd"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.fultoncountyga.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.fultoncountyga.gov/opensearch.xml


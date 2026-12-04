# data.nj.gov

Open data published by data.nj.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.nj.gov
- **API:** https://data.nj.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### YourMoney Active Pension Members

`government.data_nj_data_top1.get` · `GET /resource/44xg-bswk.json` · passed 3/3 live tests, ~1011 ms

The data file reflects data for employees who are active members in a state pension system as reported by the employer. It lists the salary eligible for pension credit for the four most recent calendar quarters reported as well as attributes that describe the status of the member for pension purposes. Additional information is in the attached dataset summary PDF (available on…

Example:

```json
{
  "action": "government.data_nj_data_top1.get",
  "inputs": {}
}
```

### YourMoney Agency Payroll

`government.data_nj_data_top2.get` · `GET /resource/iqwc-r2w7.json` · passed 3/3 live tests, ~1070 ms

This dataset contains data for State employees paid through the Centralized Payroll System. The data reflects payroll payments made to the employee for the calendar year through the date indicated. There are two types of records: MASTER and DETAIL. There is at least one MASTER and one DETAIL record per employee. Multiple DETAIL records for an employee will appear in the file f…

Example:

```json
{
  "action": "government.data_nj_data_top2.get",
  "inputs": {}
}
```

### YourMoney Agency Expenditures

`government.data_nj_data_top3.get` · `GET /resource/apet-rp2i.json` · passed 3/3 live tests, ~1310 ms

The data file reflects data for a budget fiscal year as a cumulatively fiscal year-to-date total. For ease of reporting and to facilitate understanding of the data, the expenditures are categorized by department/agency, expenditure description, organization, statewide program, funding category, expenditure category, and payee. Note that the 12 accounting months begin in July a…

Example:

```json
{
  "action": "government.data_nj_data_top3.get",
  "inputs": {}
}
```

### Vehicle Inspection Facility Locations

`government.data_nj_data_top4.get` · `GET /resource/t6tk-mr48.json` · passed 3/3 live tests, ~972 ms

List of all vehicle inspection stations located within New Jersey.

Example:

```json
{
  "action": "government.data_nj_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.nj.gov

`government.data_nj_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~560 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.nj.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_nj_data_datasets.search",
  "inputs": {
    "domains": "data.nj.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.nj.gov

`government.data_nj_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~964 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"44xg-bswk"` |

Example:

```json
{
  "action": "government.data_nj_data_rows.get",
  "inputs": {
    "dataset_id": "44xg-bswk"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nj.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.nj.gov/opensearch.xml


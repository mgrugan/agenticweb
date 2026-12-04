# data.vermont.gov

Open data published by data.vermont.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.vermont.gov
- **API:** https://data.vermont.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### State of Vermont Employee Salaries

`government.data_vermont_data_top1.get` · `GET /resource/jgqy-2smf.json` · passed 3/3 live tests, ~291 ms

Salary information for State of Vermont active employees from all branches. Generally, employees who are expected to work year-round have salaries stated as salary type "Annual." Temporary employees have salaries stated as salary type "Hourly." Legislators, who usually do not work year-round, have salaries stated as salary type "Weekly." The weekly rate reported here is the ra…

Example:

```json
{
  "action": "government.data_vermont_data_top1.get",
  "inputs": {}
}
```

### State of Vermont Grants Issued

`government.data_vermont_data_top2.get` · `GET /resource/xifk-zskz.json` · passed 3/3 live tests, ~1356 ms

Beginning January 31, 2010, pursuant to 32 V.S.A. § 314, the Department of Finance and Management is required to issue an annual report of all grants awarded. In 2012, the Department began a pilot program to include non-federal grants in its database; this effort continues today, and those grants are included in the dataset. Awards included in this dataset reflect grants autho…

Example:

```json
{
  "action": "government.data_vermont_data_top2.get",
  "inputs": {}
}
```

### DFS Licensing MasterList

`government.data_vermont_data_top3.get` · `GET /resource/cy8e-89cz.json` · passed 3/3 live tests, ~408 ms

Master list of all active licenses with the Division of Fire Safety.

Example:

```json
{
  "action": "government.data_vermont_data_top3.get",
  "inputs": {}
}
```

### Public Records Requests

`government.data_vermont_data_top4.get` · `GET /resource/476u-uxxa.json` · passed 3/3 live tests, ~711 ms

Example:

```json
{
  "action": "government.data_vermont_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.vermont.gov

`government.data_vermont_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.vermont.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_vermont_data_datasets.search",
  "inputs": {
    "domains": "data.vermont.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.vermont.gov

`government.data_vermont_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1330 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"jgqy-2smf"` |

Example:

```json
{
  "action": "government.data_vermont_data_rows.get",
  "inputs": {
    "dataset_id": "jgqy-2smf"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.vermont.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.vermont.gov/opensearch.xml


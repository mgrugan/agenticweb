# data.montgomerycountymd.gov

Open data published by data.montgomerycountymd.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.montgomerycountymd.gov
- **API:** https://data.montgomerycountymd.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Police Dispatched Incidents

`government.data_montgomerycount_top1.get` · `GET /resource/98cc-bc7d.json` · passed 3/3 live tests, ~366 ms

This dataset contains a list of Police Dispatched Incidents records. Update Frequency : 4 Times Daily

Example:

```json
{
  "action": "government.data_montgomerycount_top1.get",
  "inputs": {}
}
```

### Daily Arrests

`government.data_montgomerycount_top2.get` · `GET /resource/xhwt-7h2h.json` · passed 3/3 live tests, ~256 ms

This dataset provides the public with arrest information from the Montgomery County Central Processing Unit (CPU) systems. The data presented is derived from every booking; criminal, civil and motor vehicle entered through CPU. The data is compiled by “CRIMS”, a respected jail records-management system used by the Montgomery County Corrections and many other law enforcement ag…

Example:

```json
{
  "action": "government.data_montgomerycount_top2.get",
  "inputs": {}
}
```

### Parking Garage Space Availability

`government.data_montgomerycount_top3.get` · `GET /resource/qahs-fevu.json` · passed 3/3 live tests, ~803 ms

This dataset includes parking spaces availability for Montgomery County Public Parking Facilities. This dataset only includes facilities that are equipped with vehicle counting systems. Update frequency: Every few minutes

Example:

```json
{
  "action": "government.data_montgomerycount_top3.get",
  "inputs": {}
}
```

### Contracts

`government.data_montgomerycount_top4.get` · `GET /resource/vmu2-pnrc.json` · passed 3/3 live tests, ~1025 ms

The dataset lists all active County contracts. This list is updated daily. To obtain a copy of a contract, submit a Procurement MPIA request to #PRO.MPIA@montgomerycountymd.gov .

Example:

```json
{
  "action": "government.data_montgomerycount_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.montgomerycountymd.gov

`government.data_montgomerycount_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.montgomerycountymd.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_montgomerycount_datasets.search",
  "inputs": {
    "domains": "data.montgomerycountymd.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.montgomerycountymd.gov

`government.data_montgomerycount_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~910 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"98cc-bc7d"` |

Example:

```json
{
  "action": "government.data_montgomerycount_rows.get",
  "inputs": {
    "dataset_id": "98cc-bc7d"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.montgomerycountymd.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.montgomerycountymd.gov/opensearch.xml


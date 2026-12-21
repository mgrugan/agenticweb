# data.princegeorgescountymd.gov

Open data published by data.princegeorgescountymd.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.princegeorgescountymd.gov
- **API:** https://data.princegeorgescountymd.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Crime Incidents February 2017 to 5th July 2023

`government.data_princegeorgesco_top1.get` · `GET /resource/wb4e-w4nf.json` · passed 3/3 live tests, ~3242 ms

The Prince George’s County Police Department (PGPD) provides the displayed data as a service to our community. The included data does not represent every call for service handled by PGPD. Information is provided regarding traffic accidents, assaults, burglaries, homicides, robberies, sex offenses, stolen vehicles, thefts and vandalisms where a report has been written. Included…

Example:

```json
{
  "action": "government.data_princegeorgesco_top1.get",
  "inputs": {}
}
```

### Residential and Commercial Permits (July 2013 to Present)

`government.data_princegeorgesco_top2.get` · `GET /resource/weik-ttee.json` · passed 3/3 live tests, ~765 ms

A full listing of residential and commercial permits issued by DPIE (Department of Permitting, Inspections, and Enforcement) since July 1, 2013.

Example:

```json
{
  "action": "government.data_princegeorgesco_top2.get",
  "inputs": {}
}
```

### County Click 311 - Motorola

`government.data_princegeorgesco_top3.get` · `GET /resource/8nyi-qgn7.json` · passed 3/3 live tests, ~2035 ms

A complete listing of non-emergency 311 service requests for Prince George's County since August 2016. This dataset is scheduled to update daily.

Example:

```json
{
  "action": "government.data_princegeorgesco_top3.get",
  "inputs": {}
}
```

### County Click 311 - QAlert

`government.data_princegeorgesco_top4.get` · `GET /resource/y8p6-7ur2.json` · passed 3/3 live tests, ~1753 ms

A listing of non-emergency 311 service requests for Prince George’s County from 2012 through 2016. This dataset is no longer updated and is for archival purposes only.

Example:

```json
{
  "action": "government.data_princegeorgesco_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.princegeorgescountymd.gov

`government.data_princegeorgesco_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.princegeorgescountymd.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_princegeorgesco_datasets.search",
  "inputs": {
    "domains": "data.princegeorgescountymd.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.princegeorgescountymd.gov

`government.data_princegeorgesco_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~387 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"wb4e-w4nf"` |

Example:

```json
{
  "action": "government.data_princegeorgesco_rows.get",
  "inputs": {
    "dataset_id": "wb4e-w4nf"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.princegeorgescountymd.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.princegeorgescountymd.gov/opensearch.xml


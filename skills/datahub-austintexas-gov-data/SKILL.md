# datahub.austintexas.gov

Open data published by datahub.austintexas.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datahub.austintexas.gov
- **API:** https://datahub.austintexas.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Real-Time Traffic Incident Reports

`government.datahub_austintexas_top1.get` · `GET /resource/dx9v-zd7x.json` · passed 3/3 live tests, ~642 ms

This dataset contains traffic incident information from the Austin-Travis County traffic reports collected from the various Public Safety agencies through a data feed from the Combined Transportation, Emergency, and Communications Center (CTECC). For further context, see: - Active Incidents: Map and Context - Data Trends and Analysis The dataset is updated every 5 minutes with…

Example:

```json
{
  "action": "government.datahub_austintexas_top1.get",
  "inputs": {}
}
```

### Credit Access Businesses

`government.datahub_austintexas_top3.get` · `GET /resource/92xm-uf99.json` · passed 3/3 live tests, ~1974 ms

The data set may include active and inactive credit access businesses.

Example:

```json
{
  "action": "government.datahub_austintexas_top3.get",
  "inputs": {}
}
```

### Unclaimed Property

`government.datahub_austintexas_top4.get` · `GET /resource/h3i4-5e5v.json` · passed 3/3 live tests, ~6177 ms

Visit the City's Unclaimed Property Site, linked in the featured content below, for information about how to submit a claim if you find your name on the list. Every year, various departments of the City of Austin report unclaimed cash and valuables, from uncashed checks, deposits, refunds, overpayments or any other transactions creating a credit balance valued at $100 or less.…

Example:

```json
{
  "action": "government.datahub_austintexas_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datahub.austintexas.gov

`government.datahub_austintexas_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datahub.austintexas.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datahub_austintexas_datasets.search",
  "inputs": {
    "domains": "datahub.austintexas.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datahub.austintexas.gov

`government.datahub_austintexas_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1033 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"dx9v-zd7x"` |

Example:

```json
{
  "action": "government.datahub_austintexas_rows.get",
  "inputs": {
    "dataset_id": "dx9v-zd7x"
  }
}
```

## Site map

Crawled 1 page(s) on https://datahub.austintexas.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/3syk-w9eu.json`: failed live test: response exceeds 1000000 bytes


# corstat.coronaca.gov

Open data published by corstat.coronaca.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://corstat.coronaca.gov
- **API:** https://corstat.coronaca.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### CorStat - Building Permits

`government.corstat_coronaca_dat_top1.get` · `GET /resource/2agx-camz.json` · passed 3/3 live tests, ~899 ms

Details regarding Building permits initiated within the City of Corona, CA.

Example:

```json
{
  "action": "government.corstat_coronaca_dat_top1.get",
  "inputs": {}
}
```

### CorStat - Development Services Permits

`government.corstat_coronaca_dat_top2.get` · `GET /resource/pyyw-thwv.json` · passed 3/3 live tests, ~355 ms

Example:

```json
{
  "action": "government.corstat_coronaca_dat_top2.get",
  "inputs": {}
}
```

### CorStat - Development Services Submittal Times

`government.corstat_coronaca_dat_top3.get` · `GET /resource/swuy-9xv6.json` · passed 3/3 live tests, ~1968 ms

Example:

```json
{
  "action": "government.corstat_coronaca_dat_top3.get",
  "inputs": {}
}
```

### Homeless by Age 2022

`government.corstat_coronaca_dat_top4.get` · `GET /resource/ufcq-3rdj.json` · passed 3/3 live tests, ~4375 ms

The age groups of homeless neighbors in the city of Corona, CA.

Example:

```json
{
  "action": "government.corstat_coronaca_dat_top4.get",
  "inputs": {}
}
```

### Search the datasets published on corstat.coronaca.gov

`government.corstat_coronaca_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1289 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"corstat.coronaca.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.corstat_coronaca_dat_datasets.search",
  "inputs": {
    "domains": "corstat.coronaca.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on corstat.coronaca.gov

`government.corstat_coronaca_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~894 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"2agx-camz"` |

Example:

```json
{
  "action": "government.corstat_coronaca_dat_rows.get",
  "inputs": {
    "dataset_id": "2agx-camz"
  }
}
```

## Site map

Crawled 1 page(s) on https://corstat.coronaca.gov.
Forms found: 2 (2 search).
OpenSearch: https://corstat.coronaca.gov/opensearch.xml


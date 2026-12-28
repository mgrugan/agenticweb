# bronx.lehman.cuny.edu

Open data published by bronx.lehman.cuny.edu: search its datasets and read their rows.

- **Category:** government
- **Website:** https://bronx.lehman.cuny.edu
- **API:** https://bronx.lehman.cuny.edu
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Bronx 311 Dirty Sidewalk

`government.bronx_lehman_cuny_da_top1.get` · `GET /resource/fbbh-77rh.json` · passed 3/3 live tests, ~1341 ms

Bronx 311 data on sidewalk condition complaints to the DSNY

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_top1.get",
  "inputs": {}
}
```

### Bronx 311 Rodent Sightings

`government.bronx_lehman_cuny_da_top2.get` · `GET /resource/bzvb-yqyp.json` · passed 3/3 live tests, ~3662 ms

Rodent complaints in the Bronx . 2015-current incidents

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_top2.get",
  "inputs": {}
}
```

### Bronx 311 NYPD Traffic Enforcement Actions

`government.bronx_lehman_cuny_da_top3.get` · `GET /resource/c84z-m7di.json` · passed 3/3 live tests, ~3883 ms

Police traffic enforcement actions. Data updated daily

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_top3.get",
  "inputs": {}
}
```

### Bronx 311 HPD Heat and Hot Water Complaints

`government.bronx_lehman_cuny_da_top4.get` · `GET /resource/fwtz-drfg.json` · passed 3/3 live tests, ~1400 ms

Heat and Hot Water Complaints from 311 database. Data updated daily, January 2017-present

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on bronx.lehman.cuny.edu

`government.bronx_lehman_cuny_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"bronx.lehman.cuny.edu"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_datasets.search",
  "inputs": {
    "domains": "bronx.lehman.cuny.edu",
    "limit": 10
  }
}
```

### Get rows from any dataset on bronx.lehman.cuny.edu

`government.bronx_lehman_cuny_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1549 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"fbbh-77rh"` |

Example:

```json
{
  "action": "government.bronx_lehman_cuny_da_rows.get",
  "inputs": {
    "dataset_id": "fbbh-77rh"
  }
}
```

## Site map

Crawled 1 page(s) on https://bronx.lehman.cuny.edu.
Forms found: 2 (2 search).
OpenSearch: https://bronx.lehman.cuny.edu/opensearch.xml


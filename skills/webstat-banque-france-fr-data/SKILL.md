# webstat.banque-france.fr

Open data published by webstat.banque-france.fr: search its datasets and read their rows.

- **Category:** government
- **Website:** https://webstat.banque-france.fr
- **API:** https://webstat.banque-france.fr/api/explore/v2.1
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on webstat.banque-france.fr

`government.webstat_banque_franc_datasets.list` · `GET /catalog/datasets` · passed 3/3 live tests, ~530 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.webstat_banque_franc_datasets.list",
  "inputs": {
    "limit": 10
  }
}
```

### Tableaux et rapports préétablis

`government.webstat_banque_franc_top1.list` · `GET /catalog/datasets/tableaux_rapports_preetablis/records` · passed 3/3 live tests, ~242 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | no | string |  |
| `limit` | no | integer | `10` |
| `order_by` | no | string |  |

Example:

```json
{
  "action": "government.webstat_banque_franc_top1.list",
  "inputs": {
    "limit": 10
  }
}
```

### Get rows from any dataset on webstat.banque-france.fr

`government.webstat_banque_franc_records.get` · `GET /catalog/datasets/{dataset_id}/records` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"tableaux_rapports_preetablis"` |
| `where` | no | string |  |
| `limit` | no | integer | `10` |
| `order_by` | no | string |  |

Example:

```json
{
  "action": "government.webstat_banque_franc_records.get",
  "inputs": {
    "dataset_id": "tableaux_rapports_preetablis",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://webstat.banque-france.fr.
Forms found: 2 (0 search).


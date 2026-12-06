# hub.dati.lombardia.it

Open data published by hub.dati.lombardia.it: search its datasets and read their rows.

- **Category:** government
- **Website:** https://hub.dati.lombardia.it
- **API:** https://hub.dati.lombardia.it
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Elenco dei Distretti del Commercio della Lombardia (forma aggregata)

`government.hub_dati_lombardia_i_top3.get` · `GET /resource/tb3n-drsj.json` · passed 3/3 live tests, ~343 ms

Elenco dei Distretti del Commercio della Lombardia in forma aggregata per singolo Distretto.

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top3.get",
  "inputs": {}
}
```

### Deliberazioni Giunta Regionale della Lombardia - Art 23 d.lgs. 33/2013 - Anno…

`government.hub_dati_lombardia_i_top4.get` · `GET /resource/neys-3m5n.json` · passed 3/3 live tests, ~593 ms

Deliberazioni Giunta Regionale della Lombardia Frequenza di aggiornamento “Mai” = il dataset pubblicato alla scadenza prevista dalla normativa non subisce variazioni, salvo errori e correzioni

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top4.get",
  "inputs": {}
}
```

### Search the datasets published on hub.dati.lombardia.it

`government.hub_dati_lombardia_i_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"hub.dati.lombardia.it"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_datasets.search",
  "inputs": {
    "domains": "hub.dati.lombardia.it",
    "limit": 10
  }
}
```

### Get rows from any dataset on hub.dati.lombardia.it

`government.hub_dati_lombardia_i_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~354 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"4u58-vkq8"` |

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_rows.get",
  "inputs": {
    "dataset_id": "4u58-vkq8"
  }
}
```

## Site map

Crawled 1 page(s) on https://hub.dati.lombardia.it.
Forms found: 2 (2 search).

## Not used

- `/resource/4u58-vkq8.json`: failed live test: timeout
- `/resource/7jw9-ygfv.json`: failed live test: timeout


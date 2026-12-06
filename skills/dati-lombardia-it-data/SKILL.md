# dati.lombardia.it

Open data published by dati.lombardia.it: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.dati.lombardia.it
- **API:** https://www.dati.lombardia.it
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Comune Brescia - Elenco Decessi

`government.dati_lombardia_it_da_top1.get` · `GET /resource/avft-pty4.json` · passed 3/3 live tests, ~262 ms

Elenco Decessi

Example:

```json
{
  "action": "government.dati_lombardia_it_da_top1.get",
  "inputs": {}
}
```

### Elenco delle Associazioni di Promozione Sociale

`government.dati_lombardia_it_da_top4.get` · `GET /resource/4twa-i9aj.json` · passed 3/3 live tests, ~487 ms

Elenco delle Associazioni di Promozione Sociale iscritte nei Registri Regionale e Provinciali suddivise per Provincia e in ordine alfabetico di Comune, comprensivi delle APS a carattere nazionale. La risorsa contiene le informazioni fino al 2021. Per i dati più aggiornati fare riferimento al Registro Unico Regionale del Terzo Settore(RUNTS) che raccoglie e aggiorna i dati rela…

Example:

```json
{
  "action": "government.dati_lombardia_it_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on dati.lombardia.it

`government.dati_lombardia_it_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.dati.lombardia.it"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.dati_lombardia_it_da_datasets.search",
  "inputs": {
    "domains": "www.dati.lombardia.it",
    "limit": 10
  }
}
```

### Get rows from any dataset on dati.lombardia.it

`government.dati_lombardia_it_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~259 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"avft-pty4"` |

Example:

```json
{
  "action": "government.dati_lombardia_it_da_rows.get",
  "inputs": {
    "dataset_id": "avft-pty4"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.dati.lombardia.it.
Forms found: 2 (2 search).
OpenSearch: https://www.dati.lombardia.it/opensearch.xml

## Not used

- `/resource/gdbx-vyii.json`: failed live test: response exceeds 1000000 bytes
- `/resource/d7i4-7rpy.json`: failed live test: response exceeds 1000000 bytes


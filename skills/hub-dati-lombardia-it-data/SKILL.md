# hub.dati.lombardia.it

Open data published by hub.dati.lombardia.it: search its datasets and read their rows.

- **Category:** government
- **Website:** https://hub.dati.lombardia.it
- **API:** https://hub.dati.lombardia.it
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Elenco dei Distretti del Commercio della Lombardia (con dettaglio Comuni appa…

`government.hub_dati_lombardia_i_top1.get` · `GET /resource/4u58-vkq8.json` · passed 3/3 live tests, ~346 ms

Elenco dei Distretti del Commercio della Lombardia costituito ed aggiornato ai sensi della DGR 10397/2009 e della DGR 1833/2019. Per quanto riguarda i DID (Distretti Diffusi di rilevanza Intercomunale) sono indicati i singoli Comuni appartenenti al DID

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top1.get",
  "inputs": {}
}
```

### Matrice degli stati clinici Covid-19 inviati a ISS - ultimo invio

`government.hub_dati_lombardia_i_top2.get` · `GET /resource/7jw9-ygfv.json` · passed 3/3 live tests, ~265 ms

Di seguito vengono pubblicati i dati inviati a partire dal 2021, settimanalmente, ogni mercoledì, dalla Regione Lombardia a ISS, aggregando per tutte le date di inizio sintomi il conteggio dei casi positivi a SARS-CoV-2 per ognuno degli stati clinici o combinazione di essi possibile. Nota: i dati inviati all’Istituto Superiore di Sanità contengono informazioni di varia natura…

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top2.get",
  "inputs": {}
}
```

### Elenco dei Distretti del Commercio della Lombardia (forma aggregata)

`government.hub_dati_lombardia_i_top3.get` · `GET /resource/tb3n-drsj.json` · passed 3/3 live tests, ~187 ms

Elenco dei Distretti del Commercio della Lombardia in forma aggregata per singolo Distretto.

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top3.get",
  "inputs": {}
}
```

### Deliberazioni Giunta Regionale della Lombardia - Art 23 d.lgs. 33/2013 - Anno…

`government.hub_dati_lombardia_i_top4.get` · `GET /resource/neys-3m5n.json` · passed 3/3 live tests, ~399 ms

Deliberazioni Giunta Regionale della Lombardia Frequenza di aggiornamento “Mai” = il dataset pubblicato alla scadenza prevista dalla normativa non subisce variazioni, salvo errori e correzioni

Example:

```json
{
  "action": "government.hub_dati_lombardia_i_top4.get",
  "inputs": {}
}
```

### Search the datasets published on hub.dati.lombardia.it

`government.hub_dati_lombardia_i_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~159 ms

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

`government.hub_dati_lombardia_i_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~866 ms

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


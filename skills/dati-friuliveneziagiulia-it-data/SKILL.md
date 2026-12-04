# dati.friuliveneziagiulia.it

Open data published by dati.friuliveneziagiulia.it: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.dati.friuliveneziagiulia.it
- **API:** https://www.dati.friuliveneziagiulia.it
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Albo Pretorio

`government.dati_friuliveneziagi_top1.get` · `GET /resource/vny3-2fkg.json` · passed 3/3 live tests, ~656 ms

Collezione degli atti pubblicati, alle ore 14.30 della data di aggiornamento del dataset, negli Albi Pretori dei Comuni della Regione Autonoma Friuli Venezia Giulia, che aderiscono alla Convenzione SIIR, limitatamente alle tipologie di atto per le quali i Comuni si avvalgono del servizio come offerto in convenzione.

Example:

```json
{
  "action": "government.dati_friuliveneziagi_top1.get",
  "inputs": {}
}
```

### Strutture Alberghiere e RTA

`government.dati_friuliveneziagi_top2.get` · `GET /resource/fiiw-i5su.json` · passed 3/3 live tests, ~436 ms

Il DataSet contiene l'elenco delle strutture alberghiere, comprensive di Alberghi e Residenze turistico alberghiere certificate dai Comuni e dalla Direzione centrale attivita' produttive

Example:

```json
{
  "action": "government.dati_friuliveneziagi_top2.get",
  "inputs": {}
}
```

### Acqua - Acque di classificazione: Sotterranee

`government.dati_friuliveneziagi_top3.get` · `GET /resource/wthn-aebz.json` · passed 3/3 live tests, ~506 ms

Il report contiene l'elenco dei punti di prelievo per le acque sotterranee di classificazione con i relativi dati di concentrazione delle sostanze riportate.

Example:

```json
{
  "action": "government.dati_friuliveneziagi_top3.get",
  "inputs": {}
}
```

### Corpo elettorale del Comune di Udine 2015

`government.dati_friuliveneziagi_top4.get` · `GET /resource/nfbc-qx8j.json` · passed 3/3 live tests, ~222 ms

Elenco iscritti alle liste regolari del Comune di Udine.

Example:

```json
{
  "action": "government.dati_friuliveneziagi_top4.get",
  "inputs": {}
}
```

### Search the datasets published on dati.friuliveneziagiulia.it

`government.dati_friuliveneziagi_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.dati.friuliveneziagiulia.it"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.dati_friuliveneziagi_datasets.search",
  "inputs": {
    "domains": "www.dati.friuliveneziagiulia.it",
    "limit": 10
  }
}
```

### Get rows from any dataset on dati.friuliveneziagiulia.it

`government.dati_friuliveneziagi_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1341 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"vny3-2fkg"` |

Example:

```json
{
  "action": "government.dati_friuliveneziagi_rows.get",
  "inputs": {
    "dataset_id": "vny3-2fkg"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.dati.friuliveneziagiulia.it.
Forms found: 2 (2 search).
OpenSearch: https://www.dati.friuliveneziagiulia.it/opensearch.xml


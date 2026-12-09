# analisi.transparenciacatalunya.cat

Open data published by analisi.transparenciacatalunya.cat: search its datasets and read their rows.

- **Category:** government
- **Website:** https://analisi.transparenciacatalunya.cat
- **API:** https://analisi.transparenciacatalunya.cat
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Establiments d’allotjament turístic inscrits al Registre de Turisme de Catalunya

`government.analisi_transparenci_top1.get` · `GET /resource/t2h3-cgys.json` · passed 3/3 live tests, ~849 ms

Llistats d'empreses i establiments turístics que es dediquen professionalment a la prestació del servei d'allotjament turístic i que estan inscrits en el Registre de Turisme de Catalunya. Les empreses i establiments turístics que hi consten estan ordenats per municipi i adreça, sense perjudici d'errors, omissions i tràmits pendents d'anotació al Registre de Turisme de Cataluny…

Example:

```json
{
  "action": "government.analisi_transparenci_top1.get",
  "inputs": {}
}
```

### Quantitat d’aigua als embassaments de les Conques Internes de Catalunya (dade…

`government.analisi_transparenci_top3.get` · `GET /resource/gn9e-3qhr.json` · passed 3/3 live tests, ~226 ms

Dades diàries i històriques sobre l’estat dels embassaments de les Conques Internes de Catalunya. Les dades es publiquen agregades del dia anterior. Hi trobaràs la informació següent: - Nivell de l’aigua a cada embassament (nivell absolut) - Volum d’aigua emmagatzemada (volum embassat) - Percentatge d’aigua respecte a la capacitat total de l’embassament - Sèrie històrica dispo…

Example:

```json
{
  "action": "government.analisi_transparenci_top3.get",
  "inputs": {}
}
```

### Enunciats dels exàmens de les convocatòries per a l’accés a la funció pública…

`government.analisi_transparenci_top4.get` · `GET /resource/6p3u-9s8y.json` · passed 3/3 live tests, ~329 ms

Quadre-resum dels enunciats dels exàmens i les plantilles de correcció de les convocatòries d’accés a la funció pública publicades al DOGC, corresponents a la unitat competent en matèria de funció pública.

Example:

```json
{
  "action": "government.analisi_transparenci_top4.get",
  "inputs": {}
}
```

### Search the datasets published on analisi.transparenciacatalunya.cat

`government.analisi_transparenci_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~2033 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"analisi.transparenciacatalunya.cat"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.analisi_transparenci_datasets.search",
  "inputs": {
    "domains": "analisi.transparenciacatalunya.cat",
    "limit": 10
  }
}
```

### Get rows from any dataset on analisi.transparenciacatalunya.cat

`government.analisi_transparenci_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~949 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"t2h3-cgys"` |

Example:

```json
{
  "action": "government.analisi_transparenci_rows.get",
  "inputs": {
    "dataset_id": "t2h3-cgys"
  }
}
```

## Site map

Crawled 1 page(s) on https://analisi.transparenciacatalunya.cat.
Forms found: 2 (2 search).
OpenSearch: https://analisi.transparenciacatalunya.cat/opensearch.xml

## Not used

- `/resource/y6fz-g3ff.json`: failed live test: response exceeds 1000000 bytes


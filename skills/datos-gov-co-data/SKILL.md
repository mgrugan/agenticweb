# datos.gov.co

Open data published by datos.gov.co: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.datos.gov.co
- **API:** https://www.datos.gov.co
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Casos positivos de COVID-19 en Colombia

`government.datos_data_top2.get` · `GET /resource/gt2j-8ykr.json` · passed 3/3 live tests, ~763 ms

Información importante: En este momento respecto a la transmisión de SARS- CoV2, el país está en zona de seguridad de acuerdo con los umbrales que se construyeron para este análisis, pero todavía lleva muy poco tiempo allí para poder asegurar si está en una fase endémica o no. Debemos continuar observando por un período que supere mínimo 20 semanas. De mantenerse ahí, durante…

Example:

```json
{
  "action": "government.datos_data_top2.get",
  "inputs": {}
}
```

### CÓDIGO ÚNICO DE MEDICAMENTOS VIGENTES

`government.datos_data_top4.get` · `GET /resource/i7cb-raxc.json` · passed 3/3 live tests, ~1248 ms

INFORMACIÓN DE LOS CÓDIGOS ÚNICOS DE MEDICAMENTOS PARA LOS REGISTROS SANITARIOS VIGENTES.

Example:

```json
{
  "action": "government.datos_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datos.gov.co

`government.datos_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.datos.gov.co"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datos_data_datasets.search",
  "inputs": {
    "domains": "www.datos.gov.co",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://www.datos.gov.co.
Forms found: 2 (2 search).
OpenSearch: https://www.datos.gov.co/opensearch.xml

## Not used

- `/resource/jbjy-vk9h.json`: failed live test: response exceeds 1000000 bytes
- `/resource/p6dx-8zbt.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


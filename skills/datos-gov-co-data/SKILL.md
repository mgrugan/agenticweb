# datos.gov.co

Open data published by datos.gov.co: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.datos.gov.co
- **API:** https://www.datos.gov.co
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### CÓDIGO ÚNICO DE MEDICAMENTOS VIGENTES

`government.datos_data_top4.get` · `GET /resource/i7cb-raxc.json` · passed 3/3 live tests, ~1074 ms

INFORMACIÓN DE LOS CÓDIGOS ÚNICOS DE MEDICAMENTOS PARA LOS REGISTROS SANITARIOS VIGENTES.

Example:

```json
{
  "action": "government.datos_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datos.gov.co

`government.datos_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~128 ms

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
- `/resource/gt2j-8ykr.json`: failed live test: timeout
- `/resource/p6dx-8zbt.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


# data.oce.pr.gov

Open data published by data.oce.pr.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.oce.pr.gov
- **API:** https://data.oce.pr.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Donaciones

`government.data_oce_pr_data_top1.get` · `GET /resource/kdwd-nb6g.json` · passed 3/3 live tests, ~1398 ms

Conjunto de datos: Lista de donaciones recibidas del 2011 al presente.

Example:

```json
{
  "action": "government.data_oce_pr_data_top1.get",
  "inputs": {}
}
```

### Gastos

`government.data_oce_pr_data_top2.get` · `GET /resource/8nm2-7ihh.json` · passed 3/3 live tests, ~404 ms

Conjunto de datos: Lista de los gastos de los candidatos, partidos y comités. Los suplidores son registrados por los tesoreros de los comités de campaña.

Example:

```json
{
  "action": "government.data_oce_pr_data_top2.get",
  "inputs": {}
}
```

### Fondo Electoral

`government.data_oce_pr_data_top3.get` · `GET /resource/uxnd-q3m7.json` · passed 3/3 live tests, ~1401 ms

Asignación y Desembolsos del Fondo Electoral para Gastos Administrativos

Example:

```json
{
  "action": "government.data_oce_pr_data_top3.get",
  "inputs": {}
}
```

### Comités Registrados

`government.data_oce_pr_data_top4.get` · `GET /resource/vk59-cxym.json` · passed 3/3 live tests, ~2542 ms

Conjunto de datos: Comités de campaña registrados en la Oficina del Contralor Electoral.

Example:

```json
{
  "action": "government.data_oce_pr_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.oce.pr.gov

`government.data_oce_pr_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~695 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.oce.pr.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_oce_pr_data_datasets.search",
  "inputs": {
    "domains": "data.oce.pr.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.oce.pr.gov

`government.data_oce_pr_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~629 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"kdwd-nb6g"` |

Example:

```json
{
  "action": "government.data_oce_pr_data_rows.get",
  "inputs": {
    "dataset_id": "kdwd-nb6g"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.oce.pr.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.oce.pr.gov/opensearch.xml


# Portal de Dados Urbanos PPGAU UFF - Open data portal for Urban Resarch

Open data published by Portal de Dados Urbanos PPGAU UFF - Open data portal for Urban Resarch: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://portaldados.ppgau.uff.br
- **API:** https://portaldados.ppgau.uff.br/api/3/action
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on Portal de Dados Urbanos PPGAU UFF - Open dat…

`government.portaldados_ppgau_uf_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~5048 ms

Search the datasets published on Portal de Dados Urbanos PPGAU UFF - Open data portal for Urban Resarch

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.portaldados_ppgau_uf_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on Portal de Dados Urbanos PPGAU U…

`government.portaldados_ppgau_uf_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~2214 ms

Get a dataset's details and download links on Portal de Dados Urbanos PPGAU UFF - Open data portal for Urban Resarch

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"mapa-axial-do-municipio-do-rio-de-janeiro-rj"` |

Example:

```json
{
  "action": "government.portaldados_ppgau_uf_dataset.get",
  "inputs": {
    "id": "mapa-axial-do-municipio-do-rio-de-janeiro-rj"
  }
}
```

## Site map

Crawled 1 page(s) on https://portaldados.ppgau.uff.br.
Forms found: 3 (2 search).


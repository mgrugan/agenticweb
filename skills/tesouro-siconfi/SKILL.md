# Brazil Treasury SICONFI

Brazilian public sector accounting data from the National Treasury: the list of states and municipalities and their fiscal reports.

- **Category:** government
- **Website:** https://apidatalake.tesouro.gov.br/docs/siconfi/
- **API:** https://apidatalake.tesouro.gov.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Brazilian states and municipalities with their codes

`government.tesouro_siconfi_public_accounts.list` · `GET /ords/siconfi/tt/entes` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "government.tesouro_siconfi_public_accounts.list",
  "inputs": {
    "limit": 3
  }
}
```

### Budget execution report lines of a state or municipality

`government.tesouro_siconfi_public_accounts.get` · `GET /ords/siconfi/tt/rreo` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `an_exercicio` | yes | integer | `2023` |
| `nr_periodo` | yes | integer | `6` |
| `co_tipo_demonstrativo` | yes | string | `"RREO"` |
| `id_ente` | yes | integer | `35` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.tesouro_siconfi_public_accounts.get",
  "inputs": {
    "an_exercicio": 2023,
    "nr_periodo": 6,
    "co_tipo_demonstrativo": "RREO",
    "id_ente": 35,
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://apidatalake.tesouro.gov.br.


# Afterbanks

La estandarización de la conexión con cualquier banco en tiempo real.

- **Category:** finance
- **Website:** https://afterbanks.com
- **API:** https://www.afterbanks.com
- **robots.txt:** 23 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lista de bancos soportados

`finance.afterbanks_forms.list` · `GET /forms` · passed 3/3 live tests, ~674 ms

Obtén una lista completa de los bancos soportados, así como los nombres de los campos necesarios para dibujar un formulario de login similar al oritinal del banco.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country_code` | no | string |  |

Example:

```json
{
  "action": "finance.afterbanks_forms.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://afterbanks.com.


# Ecuador SRI Taxpayer Register

Ecuador's tax authority register: taxpayer name, status, regime and activity by RUC number.

- **Category:** government
- **Website:** https://srienlinea.sri.gob.ec/
- **API:** https://srienlinea.sri.gob.ec
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Taxpayer record by RUC

`government.ecuador_sri_taxpayer_taxpayers.get` · `GET /sri-catastro-sujeto-servicio-internet/rest/ConsolidadoContribuyente/obtenerPorNumerosRuc` · passed 3/3 live tests, ~1520 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ruc` | yes | string | `"1790016919001"` |

Example:

```json
{
  "action": "government.ecuador_sri_taxpayer_taxpayers.get",
  "inputs": {
    "ruc": "1790016919001"
  }
}
```

## Site map

Crawled 1 page(s) on https://srienlinea.sri.gob.ec.


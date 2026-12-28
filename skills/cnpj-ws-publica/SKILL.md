# CNPJ.ws Public

Brazilian federal company register: full record for a CNPJ including legal nature, share capital, partners and state tax registrations.

- **Category:** business
- **Website:** https://www.cnpj.ws/docs/api-publica/consultando-cnpj
- **API:** https://publica.cnpj.ws
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Brazilian company by CNPJ

`business.cnpj_ws_publica_companies.get` · `GET /cnpj/{cnpj}` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cnpj` | yes | string | `"33000167000101"` |

Example:

```json
{
  "action": "business.cnpj_ws_publica_companies.get",
  "inputs": {
    "cnpj": "33000167000101"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.cnpj.ws.
Publishes llms.txt.


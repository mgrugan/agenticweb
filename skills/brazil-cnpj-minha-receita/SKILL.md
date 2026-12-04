# Minha Receita (Brazil CNPJ Lookup)

Look up a Brazilian company by its CNPJ tax number using the federal revenue service's open data: legal name, address, activity, status and partners.

- **Category:** business
- **Website:** https://docs.minhareceita.org/
- **API:** https://minhareceita.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Brazilian company by CNPJ

`business.brazil_cnpj_minha_re_companies.get` · `GET /{cnpj}` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cnpj` | yes | string | `"33000167000101"` |

Example:

```json
{
  "action": "business.brazil_cnpj_minha_re_companies.get",
  "inputs": {
    "cnpj": "33000167000101"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.minhareceita.org.
Forms found: 3 (0 search).


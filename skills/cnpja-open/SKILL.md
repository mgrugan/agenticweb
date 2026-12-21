# CNPJá Open

Free lookup of Brazilian companies by CNPJ (status, partners, activities, address) and of postal codes (CEP).

- **Category:** business
- **Website:** https://cnpja.com/api/open
- **API:** https://open.cnpja.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Brazilian company establishment by CNPJ

`business.cnpja_open_companies.get` · `GET /office/{cnpj}` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cnpj` | yes | string | `"33000167000101"` |

Example:

```json
{
  "action": "business.cnpja_open_companies.get",
  "inputs": {
    "cnpj": "33000167000101"
  }
}
```

### Look up a Brazilian postal code (CEP)

`business.cnpja_open_address.get` · `GET /zip/{cep}` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cep` | yes | string | `"01001000"` |

Example:

```json
{
  "action": "business.cnpja_open_address.get",
  "inputs": {
    "cep": "01001000"
  }
}
```

## Site map

Crawled 1 page(s) on https://cnpja.com.


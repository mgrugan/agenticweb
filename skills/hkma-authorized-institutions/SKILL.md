# HKMA Register of Authorized Institutions

The Hong Kong Monetary Authority's official register of licensed banks, restricted licence banks, deposit-taking companies and local representative offices.

- **Category:** finance
- **Website:** https://apidocs.hkma.gov.hk/documentation/bank-svf-info/register-ais-lros/
- **API:** https://api.hkma.gov.hk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Banks and other institutions authorised in Hong Kong

`finance.hkma_authorized_inst_banks.list` · `GET /public/bank-svf-info/register-ais-lros` · passed 3/3 live tests, ~219 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string | `"en"` |
| `pagesize` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "finance.hkma_authorized_inst_banks.list",
  "inputs": {
    "lang": "en",
    "pagesize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://apidocs.hkma.gov.hk.


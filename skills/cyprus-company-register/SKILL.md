# Cyprus Open Data (Company Register)

Search the Cyprus Registrar of Companies list: organisation name, registration number, type, status and registration date.

- **Category:** government
- **Website:** https://www.data.gov.cy/
- **API:** https://www.data.gov.cy
- **robots.txt:** 67 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Cyprus registered companies

`government.cyprus_company_regis_companies.search` · `GET /api/action/datastore/search.json` · passed 3/3 live tests, ~899 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"b48bf3b6-51f2-4368-8eaa-63d61836aaa9"` |
| `q` | yes | string | `"bank"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "government.cyprus_company_regis_companies.search",
  "inputs": {
    "resource_id": "b48bf3b6-51f2-4368-8eaa-63d61836aaa9",
    "q": "bank",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.data.gov.cy.
Forms found: 3 (3 search).


# Company Name to Website Lookup

Type a company or brand name and get back the matching companies with their website addresses.

- **Category:** business
- **Website:** https://clearbit.com/docs#autocomplete-api
- **API:** https://autocomplete.clearbit.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Companies matching a name, with their website domain

`business.clearbit_company_aut_companies.search` · `GET /v1/companies/suggest` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"nike"` |

Example:

```json
{
  "action": "business.clearbit_company_aut_companies.search",
  "inputs": {
    "query": "nike"
  }
}
```

## Site map

Crawled 1 page(s) on https://clearbit.com.


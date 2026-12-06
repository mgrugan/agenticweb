# Corporations Canada

Federal corporation records from Corporations Canada: status, registered address, business number, annual return filings and history for a corporation number.

- **Category:** government
- **Website:** https://ised-isde.canada.ca/site/corporations-canada/en/accessing-federal-corporation-json-datasets
- **API:** https://ised-isde.canada.ca
- **robots.txt:** 44 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Canadian federal corporation by number

`government.canada_federal_corpo_companies.get` · `GET /cc/lgcy/api/corporations/{id}.json` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"4264304"` |
| `lang` | yes | string | `"eng"` |

Example:

```json
{
  "action": "government.canada_federal_corpo_companies.get",
  "inputs": {
    "id": "4264304",
    "lang": "eng"
  }
}
```

## Site map

Crawled 3 page(s) on https://ised-isde.canada.ca.
Forms found: 3 (3 search).


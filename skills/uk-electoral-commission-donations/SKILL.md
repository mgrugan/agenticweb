# UK Electoral Commission Political Finance

Search donations reported by UK political parties and campaigners: donor, recipient, value and date.

- **Category:** government
- **Website:** https://search.electoralcommission.org.uk/
- **API:** https://search.electoralcommission.org.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search reported political donations

`government.uk_electoral_commiss_donations.search` · `GET /api/search/Donations` · passed 3/3 live tests, ~289 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `rows` | yes | integer | `10` |
| `currentPage` | yes | integer | `1` |
| `query` | no | string |  |
| `sort` | no | string |  |
| `order` | no | string |  |

Example:

```json
{
  "action": "government.uk_electoral_commiss_donations.search",
  "inputs": {
    "rows": 10,
    "currentPage": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://search.electoralcommission.org.uk.


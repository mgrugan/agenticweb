# Norway Election Results (valgresultat.no)

Get official national results for a Norwegian parliamentary election, with votes and seats by party.

- **Category:** government
- **Website:** https://valgresultat.no/
- **API:** https://valgresultat.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### National parliamentary election results

`government.no_valgresultat_norway.get` · `GET /api/{year}/st` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2021` |

Example:

```json
{
  "action": "government.no_valgresultat_norway.get",
  "inputs": {
    "year": 2021
  }
}
```

## Site map

Crawled 1 page(s) on https://valgresultat.no.


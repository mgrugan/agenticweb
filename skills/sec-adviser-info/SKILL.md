# Investment Adviser Public Disclosure

Check US registered investment adviser firms and their representatives: registration status, addresses and disclosure flags.

- **Category:** finance
- **Website:** https://adviserinfo.sec.gov/
- **API:** https://api.adviserinfo.sec.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search investment adviser firms by name

`finance.sec_adviser_firms.search` · `GET /search/firm` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"vanguard"` |
| `nrows` | no | integer |  |

Example:

```json
{
  "action": "finance.sec_adviser_firms.search",
  "inputs": {
    "query": "vanguard"
  }
}
```

### Get an adviser firm's record by CRD number

`finance.sec_adviser_firms.get` · `GET /search/firm/{crd}` · passed 3/3 live tests, ~195 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `crd` | yes | string | `"105958"` |

Example:

```json
{
  "action": "finance.sec_adviser_firms.get",
  "inputs": {
    "crd": "105958"
  }
}
```

### Search individual adviser representatives

`finance.sec_adviser_individuals.search` · `GET /search/individual` · passed 3/3 live tests, ~302 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"smith"` |
| `nrows` | no | integer |  |

Example:

```json
{
  "action": "finance.sec_adviser_individuals.search",
  "inputs": {
    "query": "smith"
  }
}
```

## Site map

Crawled 1 page(s) on https://adviserinfo.sec.gov.


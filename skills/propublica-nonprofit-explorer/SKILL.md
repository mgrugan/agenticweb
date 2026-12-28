# ProPublica Nonprofit Explorer

Look up US tax-exempt organisations and the finances they report to the IRS on Form 990: revenue, expenses, assets and executive pay.

- **Category:** finance
- **Website:** https://projects.propublica.org/nonprofits/api
- **API:** https://projects.propublica.org
- **robots.txt:** 21 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find nonprofits by name

`finance.propublica_nonprofit_nonprofits.search` · `GET /nonprofits/api/v2/search.json` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"red cross"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "finance.propublica_nonprofit_nonprofits.search",
  "inputs": {
    "q": "red cross"
  }
}
```

### A nonprofit's profile and yearly Form 990 financials

`finance.propublica_nonprofit_nonprofits.get` · `GET /nonprofits/api/v2/organizations/{ein}.json` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ein` | yes | string | `"530196605"` |

Example:

```json
{
  "action": "finance.propublica_nonprofit_nonprofits.get",
  "inputs": {
    "ein": "530196605"
  }
}
```

## Site map

Crawled 3 page(s) on https://projects.propublica.org.
Forms found: 2 (2 search).


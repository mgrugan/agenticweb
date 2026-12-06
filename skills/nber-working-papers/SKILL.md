# NBER Working Papers

Working papers from the National Bureau of Economic Research, the leading US economics research organisation: search new research on markets, monetary policy, labour, trade and public finance.

- **Category:** finance
- **Website:** https://www.nber.org/papers
- **API:** https://www.nber.org
- **robots.txt:** 40 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search working papers; newest first when no words are given

`finance.nber_working_papers_research.search` · `GET /api/v1/working_page_listing/contentType/working_paper/_/_/search` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `1` |
| `perPage` | yes | integer | `5` |
| `q` | no | string |  |

Example:

```json
{
  "action": "finance.nber_working_papers_research.search",
  "inputs": {
    "page": 1,
    "perPage": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nber.org.
Forms found: 6 (6 search).


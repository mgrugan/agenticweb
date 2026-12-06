# First Freedom Bank

The official website of First Freedom Bank (Lebanon, TN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firstfreedombank.com
- **API:** https://www.firstfreedombank.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of First Freedom Bank

`finance.usbank_firstfreedomb_search.search` · `GET /search` · passed 3/3 live tests, ~2685 ms

Search all news and pages on the official website of First Freedom Bank (Lebanon, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fundraiser"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstfreedomb_search.search",
  "inputs": {
    "search": "fundraiser",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firstfreedombank.com.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403


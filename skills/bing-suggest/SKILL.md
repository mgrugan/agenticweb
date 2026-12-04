# Bing Search Suggestions

See what Bing suggests as people type a search, for keyword research and content ideas.

- **Category:** web
- **Website:** https://www.bing.com/
- **API:** https://api.bing.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search phrases Bing suggests for a keyword

`web.bing_suggest_keywords.search` · `GET /osjson.aspx` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"email marketing"` |

Example:

```json
{
  "action": "web.bing_suggest_keywords.search",
  "inputs": {
    "query": "email marketing"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.bing.com.
Forms found: 3 (3 search).


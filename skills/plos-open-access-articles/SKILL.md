# PLOS Open Access Articles

Search the full text of open-access PLOS journal articles, all free to read and reuse in teaching.

- **Category:** science
- **Website:** https://api.plos.org/solr/faq/
- **API:** https://api.plos.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search PLOS articles

`science.plos_open_access_art_papers.search` · `GET /search` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"homework"` |
| `rows` | yes | integer | `3` |
| `fl` | yes | string | `"id,title_display,journal,publication_date,author_display"` |
| `wt` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.plos_open_access_art_papers.search",
  "inputs": {
    "q": "homework",
    "rows": 3,
    "fl": "id,title_display,journal,publication_date,author_display",
    "wt": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.plos.org.


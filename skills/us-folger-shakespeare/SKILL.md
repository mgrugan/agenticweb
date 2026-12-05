# Folger Shakespeare Library

Search the Folger Shakespeare Library's site for play summaries, teaching resources, podcasts and articles on Shakespeare and his world.

- **Category:** media
- **Website:** https://www.folger.edu
- **API:** https://www.folger.edu
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_folger_shakespear_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hamlet"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_folger_shakespear_news.search",
  "inputs": {
    "search": "hamlet",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.folger.edu.
Forms found: 1 (1 search).


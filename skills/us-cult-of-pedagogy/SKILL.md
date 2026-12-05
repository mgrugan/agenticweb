# Cult of Pedagogy

Search articles and podcast episodes on teaching strategies, classroom management and education technology.

- **Category:** media
- **Website:** https://www.cultofpedagogy.com
- **API:** https://www.cultofpedagogy.com
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_cult_of_pedagogy_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"feedback"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_cult_of_pedagogy_news.search",
  "inputs": {
    "search": "feedback",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.cultofpedagogy.com.
Forms found: 4 (3 search).
Publishes llms.txt.


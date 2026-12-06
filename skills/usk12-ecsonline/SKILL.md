# Environmental Charter Middle - Inglewood District

The official website of Environmental Charter Middle - Inglewood District (Inglewood, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://ecsonline.org
- **API:** https://ecsonline.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Environmental Charter Middle - Inglewood D…

`education.usk12_ecsonline_news.search` · `GET /posts` · passed 3/3 live tests, ~1920 ms

Latest news, announcements and notices published on the official website of Environmental Charter Middle - Inglewood District (Inglewood, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ecsonline_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Environmental Charter Middle - Inglewoo…

`education.usk12_ecsonline_pages.search` · `GET /pages` · passed 3/3 live tests, ~4137 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Environmental Charter Middle - Inglewood District (Inglewood, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ecsonline_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Environmental Charter Middle - I…

`education.usk12_ecsonline_search.search` · `GET /search` · passed 3/3 live tests, ~3947 ms

Search all news and pages on the official website of Environmental Charter Middle - Inglewood District (Inglewood, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"proveedor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ecsonline_search.search",
  "inputs": {
    "search": "proveedor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ecsonline.org.


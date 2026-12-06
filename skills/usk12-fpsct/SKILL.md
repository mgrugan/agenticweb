# Farmington School District

The official website of Farmington School District (Farmington, CT): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://fpsct.org
- **API:** https://fpsct.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Farmington School District

`education.usk12_fpsct_news.search` · `GET /posts` · passed 3/3 live tests, ~260 ms

Latest news, announcements and notices published on the official website of Farmington School District (Farmington, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fpsct_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Farmington School District

`education.usk12_fpsct_pages.search` · `GET /pages` · passed 3/3 live tests, ~571 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Farmington School District (Farmington, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fpsct_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Farmington School District

`education.usk12_fpsct_search.search` · `GET /search` · passed 3/3 live tests, ~1283 ms

Search all news and pages on the official website of Farmington School District (Farmington, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"farmington"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_fpsct_search.search",
  "inputs": {
    "search": "farmington",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fpsct.org.


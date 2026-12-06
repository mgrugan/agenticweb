# Accelerated Charter Elementary District

The official website of Accelerated Charter Elementary District (Los Angeles, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://accelerated.org
- **API:** https://accelerated.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Accelerated Charter Elementary District

`education.usk12_accelerated_news.search` · `GET /posts` · passed 3/3 live tests, ~6551 ms

Latest news, announcements and notices published on the official website of Accelerated Charter Elementary District (Los Angeles, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_accelerated_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Accelerated Charter Elementary District

`education.usk12_accelerated_pages.search` · `GET /pages` · passed 3/3 live tests, ~4008 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Accelerated Charter Elementary District (Los Angeles, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_accelerated_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Accelerated Charter Elementary D…

`education.usk12_accelerated_search.search` · `GET /search` · passed 3/3 live tests, ~4547 ms

Search all news and pages on the official website of Accelerated Charter Elementary District (Los Angeles, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announcement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_accelerated_search.search",
  "inputs": {
    "search": "announcement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://accelerated.org.


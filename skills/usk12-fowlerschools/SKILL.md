# Fowler Public Schools

The official website of Fowler Public Schools (Fowler, MI): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.fowlerschools.net
- **API:** https://www.fowlerschools.net/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fowler Public Schools

`education.usk12_fowlerschools_news.search` · `GET /posts` · passed 3/3 live tests, ~3039 ms

Latest news, announcements and notices published on the official website of Fowler Public Schools (Fowler, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fowlerschools_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fowler Public Schools

`education.usk12_fowlerschools_pages.search` · `GET /pages` · passed 3/3 live tests, ~2058 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fowler Public Schools (Fowler, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fowlerschools_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fowler Public Schools

`education.usk12_fowlerschools_search.search` · `GET /search` · passed 3/3 live tests, ~2392 ms

Search all news and pages on the official website of Fowler Public Schools (Fowler, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_fowlerschools_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fowlerschools.net.


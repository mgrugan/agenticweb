# Capitan

The official website of Capitan (Capitan, NM): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.capitantigers.org
- **API:** https://www.capitantigers.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Capitan

`education.usk12_capitantigers_news.search` · `GET /posts` · passed 3/3 live tests, ~7745 ms

Latest news, announcements and notices published on the official website of Capitan (Capitan, NM), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_capitantigers_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Capitan

`education.usk12_capitantigers_pages.search` · `GET /pages` · passed 3/3 live tests, ~8533 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Capitan (Capitan, NM).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_capitantigers_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Capitan

`education.usk12_capitantigers_search.search` · `GET /search` · passed 3/3 live tests, ~4611 ms

Search all news and pages on the official website of Capitan (Capitan, NM) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"weekly"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_capitantigers_search.search",
  "inputs": {
    "search": "weekly",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.capitantigers.org.


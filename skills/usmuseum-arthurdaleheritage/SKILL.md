# Arthurdale Heritage

The official website of Arthurdale Heritage (Arthurdale, WV): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.arthurdaleheritage.org
- **API:** https://www.arthurdaleheritage.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arthurdale Heritage

`places.usmuseum_arthurdaleh_news.search` · `GET /posts` · passed 3/3 live tests, ~2803 ms

Latest news, announcements and notices published on the official website of Arthurdale Heritage (Arthurdale, WV), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_arthurdaleh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arthurdale Heritage

`places.usmuseum_arthurdaleh_pages.search` · `GET /pages` · passed 3/3 live tests, ~2379 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arthurdale Heritage (Arthurdale, WV).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_arthurdaleh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arthurdale Heritage

`places.usmuseum_arthurdaleh_search.search` · `GET /search` · passed 3/3 live tests, ~2805 ms

Search all news and pages on the official website of Arthurdale Heritage (Arthurdale, WV) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"arthurdale"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_arthurdaleh_search.search",
  "inputs": {
    "search": "arthurdale",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.arthurdaleheritage.org.


# Crockett Historical Society

The official website of Crockett Historical Society (Crockett, CA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://crockettmuseum.org
- **API:** https://crockettmuseum.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Crockett Historical Society

`places.usmuseum_crockettmus_news.search` · `GET /posts` · passed 3/3 live tests, ~2608 ms

Latest news, announcements and notices published on the official website of Crockett Historical Society (Crockett, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_crockettmus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Crockett Historical Society

`places.usmuseum_crockettmus_pages.search` · `GET /pages` · passed 3/3 live tests, ~5063 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Crockett Historical Society (Crockett, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_crockettmus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Crockett Historical Society

`places.usmuseum_crockettmus_search.search` · `GET /search` · passed 3/3 live tests, ~2639 ms

Search all news and pages on the official website of Crockett Historical Society (Crockett, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"history"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_crockettmus_search.search",
  "inputs": {
    "search": "history",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://crockettmuseum.org.


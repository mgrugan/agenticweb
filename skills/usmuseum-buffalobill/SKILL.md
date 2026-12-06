# Buffalo Bill Memorial Museum

The official website of Buffalo Bill Memorial Museum (Golden, CO): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://buffalobill.org
- **API:** https://buffalobill.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Buffalo Bill Memorial Museum

`places.usmuseum_buffalobill_news.search` · `GET /posts` · passed 3/3 live tests, ~2070 ms

Latest news, announcements and notices published on the official website of Buffalo Bill Memorial Museum (Golden, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_buffalobill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Buffalo Bill Memorial Museum

`places.usmuseum_buffalobill_pages.search` · `GET /pages` · passed 3/3 live tests, ~2078 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Buffalo Bill Memorial Museum (Golden, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_buffalobill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Buffalo Bill Memorial Museum

`places.usmuseum_buffalobill_search.search` · `GET /search` · passed 3/3 live tests, ~2063 ms

Search all news and pages on the official website of Buffalo Bill Memorial Museum (Golden, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_buffalobill_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://buffalobill.org.


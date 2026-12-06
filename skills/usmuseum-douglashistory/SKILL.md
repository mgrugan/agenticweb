# Superior Historical Society

The official website of Superior Historical Society (Superior, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://douglashistory.org
- **API:** https://douglashistory.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Superior Historical Society

`places.usmuseum_douglashist_news.search` · `GET /posts` · passed 3/3 live tests, ~1749 ms

Latest news, announcements and notices published on the official website of Superior Historical Society (Superior, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_douglashist_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Superior Historical Society

`places.usmuseum_douglashist_pages.search` · `GET /pages` · passed 3/3 live tests, ~1709 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Superior Historical Society (Superior, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_douglashist_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Superior Historical Society

`places.usmuseum_douglashist_search.search` · `GET /search` · passed 3/3 live tests, ~2754 ms

Search all news and pages on the official website of Superior Historical Society (Superior, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exhibit"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_douglashist_search.search",
  "inputs": {
    "search": "exhibit",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://douglashistory.org.


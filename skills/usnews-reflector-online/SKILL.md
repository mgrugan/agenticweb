# Reflector

The official website of Reflector: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.reflector-online.com
- **API:** https://www.reflector-online.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Reflector

`media.usnews_reflector_onl_news.search` · `GET /posts` · passed 3/3 live tests, ~418 ms

Latest news, announcements and notices published on the official website of Reflector, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_reflector_onl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Reflector

`media.usnews_reflector_onl_pages.search` · `GET /pages` · passed 3/3 live tests, ~258 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Reflector.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_reflector_onl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Reflector

`media.usnews_reflector_onl_search.search` · `GET /search` · passed 3/3 live tests, ~2123 ms

Search all news and pages on the official website of Reflector and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_reflector_onl_search.search",
  "inputs": {
    "search": "celebration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.reflector-online.com.


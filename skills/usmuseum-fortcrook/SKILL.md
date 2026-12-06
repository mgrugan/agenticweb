# Fort Crook Historical Society & Museum

The official website of Fort Crook Historical Society & Museum (Fall River Mills, CA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.fortcrook.com
- **API:** https://www.fortcrook.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fort Crook Historical Society & Museum

`places.usmuseum_fortcrook_news.search` · `GET /posts` · passed 3/3 live tests, ~1615 ms

Latest news, announcements and notices published on the official website of Fort Crook Historical Society & Museum (Fall River Mills, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fortcrook_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fort Crook Historical Society & Museum

`places.usmuseum_fortcrook_pages.search` · `GET /pages` · passed 3/3 live tests, ~1049 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fort Crook Historical Society & Museum (Fall River Mills, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fortcrook_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fort Crook Historical Society & …

`places.usmuseum_fortcrook_search.search` · `GET /search` · passed 3/3 live tests, ~937 ms

Search all news and pages on the official website of Fort Crook Historical Society & Museum (Fall River Mills, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_fortcrook_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fortcrook.com.


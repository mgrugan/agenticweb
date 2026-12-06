# Brighton Township Historical Society

The official website of Brighton Township Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.brightontwp.org
- **API:** https://www.brightontwp.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brighton Township Historical Society

`places.usmuseum_brightontwp_news.search` · `GET /posts` · passed 3/3 live tests, ~3514 ms

Latest news, announcements and notices published on the official website of Brighton Township Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_brightontwp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brighton Township Historical Society

`places.usmuseum_brightontwp_pages.search` · `GET /pages` · passed 3/3 live tests, ~5818 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brighton Township Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_brightontwp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brighton Township Historical Soc…

`places.usmuseum_brightontwp_search.search` · `GET /search` · passed 3/3 live tests, ~4118 ms

Search all news and pages on the official website of Brighton Township Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"firearms"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_brightontwp_search.search",
  "inputs": {
    "search": "firearms",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brightontwp.org.
Publishes llms.txt.


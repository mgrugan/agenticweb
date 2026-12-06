# Bird Conservancy of the Rockies

The official website of Bird Conservancy of the Rockies: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.birdconservancy.org
- **API:** https://www.birdconservancy.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bird Conservancy of the Rockies

`social.usnonprofit_birdcons_news.search` · `GET /posts` · passed 3/3 live tests, ~1367 ms

Latest news, announcements and notices published on the official website of Bird Conservancy of the Rockies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_birdcons_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bird Conservancy of the Rockies

`social.usnonprofit_birdcons_pages.search` · `GET /pages` · passed 3/3 live tests, ~2237 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bird Conservancy of the Rockies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_birdcons_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bird Conservancy of the Rockies

`social.usnonprofit_birdcons_search.search` · `GET /search` · passed 3/3 live tests, ~983 ms

Search all news and pages on the official website of Bird Conservancy of the Rockies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"connecting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_birdcons_search.search",
  "inputs": {
    "search": "connecting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.birdconservancy.org.
Publishes llms.txt.


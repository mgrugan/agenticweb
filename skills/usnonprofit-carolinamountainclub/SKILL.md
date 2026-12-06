# Carolina Mountain Club

The official website of Carolina Mountain Club: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://carolinamountainclub.org
- **API:** https://carolinamountainclub.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Carolina Mountain Club

`social.usnonprofit_carolina_news.search` · `GET /posts` · passed 3/3 live tests, ~2686 ms

Latest news, announcements and notices published on the official website of Carolina Mountain Club, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_carolina_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Carolina Mountain Club

`social.usnonprofit_carolina_pages.search` · `GET /pages` · passed 3/3 live tests, ~2380 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Carolina Mountain Club.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_carolina_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Carolina Mountain Club

`social.usnonprofit_carolina_search.search` · `GET /search` · passed 3/3 live tests, ~1847 ms

Search all news and pages on the official website of Carolina Mountain Club and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exceptional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_carolina_search.search",
  "inputs": {
    "search": "exceptional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://carolinamountainclub.org.
Publishes llms.txt.


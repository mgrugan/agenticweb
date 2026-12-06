# Special Olympics Northern California

The official website of Special Olympics Northern California: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sonc.org
- **API:** https://sonc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Special Olympics Northern California

`social.usnonprofit_sonc_news.search` · `GET /posts` · passed 3/3 live tests, ~860 ms

Latest news, announcements and notices published on the official website of Special Olympics Northern California, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sonc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Special Olympics Northern California

`social.usnonprofit_sonc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1513 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Special Olympics Northern California.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sonc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Special Olympics Northern Califo…

`social.usnonprofit_sonc_search.search` · `GET /search` · passed 3/3 live tests, ~1593 ms

Search all news and pages on the official website of Special Olympics Northern California and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"special"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sonc_search.search",
  "inputs": {
    "search": "special",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sonc.org.
Publishes llms.txt.


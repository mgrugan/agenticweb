# American Legion Department of Washington

The official website of American Legion Department of Washington: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.walegion.org
- **API:** https://www.walegion.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Legion Department of Washington

`social.usnonprofit_walegion_news.search` · `GET /posts` · passed 3/3 live tests, ~3254 ms

Latest news, announcements and notices published on the official website of American Legion Department of Washington, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_walegion_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Legion Department of Washington

`social.usnonprofit_walegion_pages.search` · `GET /pages` · passed 3/3 live tests, ~1995 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Legion Department of Washington.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_walegion_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Legion Department of Wa…

`social.usnonprofit_walegion_search.search` · `GET /search` · passed 3/3 live tests, ~2213 ms

Search all news and pages on the official website of American Legion Department of Washington and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"windhaven"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_walegion_search.search",
  "inputs": {
    "search": "windhaven",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.walegion.org.
Publishes llms.txt.


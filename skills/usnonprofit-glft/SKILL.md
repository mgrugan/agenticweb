# Great Lakes Fishery Trust

The official website of Great Lakes Fishery Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.glft.org
- **API:** https://www.glft.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Great Lakes Fishery Trust

`social.usnonprofit_glft_news.search` · `GET /posts` · passed 3/3 live tests, ~1024 ms

Latest news, announcements and notices published on the official website of Great Lakes Fishery Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_glft_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Great Lakes Fishery Trust

`social.usnonprofit_glft_pages.search` · `GET /pages` · passed 3/3 live tests, ~915 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Great Lakes Fishery Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_glft_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Great Lakes Fishery Trust

`social.usnonprofit_glft_search.search` · `GET /search` · passed 3/3 live tests, ~1253 ms

Search all news and pages on the official website of Great Lakes Fishery Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"independent"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_glft_search.search",
  "inputs": {
    "search": "independent",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.glft.org.


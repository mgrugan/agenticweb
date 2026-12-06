# California Agricultural Leadership Foundation

The official website of California Agricultural Leadership Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.agleaders.org
- **API:** https://www.agleaders.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California Agricultural Leadership Foundation

`social.usnonprofit_agleader_news.search` · `GET /posts` · passed 3/3 live tests, ~933 ms

Latest news, announcements and notices published on the official website of California Agricultural Leadership Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_agleader_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California Agricultural Leadership Foun…

`social.usnonprofit_agleader_pages.search` · `GET /pages` · passed 3/3 live tests, ~780 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California Agricultural Leadership Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_agleader_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of California Agricultural Leadersh…

`social.usnonprofit_agleader_search.search` · `GET /search` · passed 3/3 live tests, ~982 ms

Search all news and pages on the official website of California Agricultural Leadership Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fundraisers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_agleader_search.search",
  "inputs": {
    "search": "fundraisers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.agleaders.org.


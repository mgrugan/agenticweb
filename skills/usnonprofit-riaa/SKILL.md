# Recording Industry Association of America

The official website of Recording Industry Association of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.riaa.com
- **API:** https://www.riaa.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Recording Industry Association of America

`social.usnonprofit_riaa_news.search` · `GET /posts` · passed 3/3 live tests, ~420 ms

Latest news, announcements and notices published on the official website of Recording Industry Association of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_riaa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Recording Industry Association of America

`social.usnonprofit_riaa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1099 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Recording Industry Association of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_riaa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Recording Industry Association o…

`social.usnonprofit_riaa_search.search` · `GET /search` · passed 3/3 live tests, ~1268 ms

Search all news and pages on the official website of Recording Industry Association of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"international"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_riaa_search.search",
  "inputs": {
    "search": "international",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.riaa.com.


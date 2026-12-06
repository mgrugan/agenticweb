# Small Press Expo

The official website of Small Press Expo: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.smallpressexpo.com
- **API:** https://www.smallpressexpo.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Small Press Expo

`social.usnonprofit_smallpre_news.search` · `GET /posts` · passed 3/3 live tests, ~1776 ms

Latest news, announcements and notices published on the official website of Small Press Expo, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_smallpre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Small Press Expo

`social.usnonprofit_smallpre_pages.search` · `GET /pages` · passed 3/3 live tests, ~884 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Small Press Expo.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_smallpre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Small Press Expo

`social.usnonprofit_smallpre_search.search` · `GET /search` · passed 3/3 live tests, ~1566 ms

Search all news and pages on the official website of Small Press Expo and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"return"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_smallpre_search.search",
  "inputs": {
    "search": "return",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.smallpressexpo.com.


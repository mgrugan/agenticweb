# World Bible School

The official website of World Bible School: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.worldbibleschool.net
- **API:** https://www.worldbibleschool.net/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Bible School

`social.usnonprofit_worldbib_news.search` · `GET /posts` · passed 3/3 live tests, ~1047 ms

Latest news, announcements and notices published on the official website of World Bible School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldbib_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Bible School

`social.usnonprofit_worldbib_pages.search` · `GET /pages` · passed 3/3 live tests, ~984 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Bible School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldbib_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of World Bible School

`social.usnonprofit_worldbib_search.search` · `GET /search` · passed 3/3 live tests, ~961 ms

Search all news and pages on the official website of World Bible School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"challenge"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_worldbib_search.search",
  "inputs": {
    "search": "challenge",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.worldbibleschool.net.


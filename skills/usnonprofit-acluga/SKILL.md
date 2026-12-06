# American Civil Liberties Union of Georgia

The official website of American Civil Liberties Union of Georgia: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.acluga.org
- **API:** https://www.acluga.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Civil Liberties Union of Georgia

`social.usnonprofit_acluga_news.search` · `GET /posts` · passed 3/3 live tests, ~3026 ms

Latest news, announcements and notices published on the official website of American Civil Liberties Union of Georgia, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acluga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Civil Liberties Union of Georgia

`social.usnonprofit_acluga_pages.search` · `GET /pages` · passed 3/3 live tests, ~1601 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Civil Liberties Union of Georgia.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acluga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Civil Liberties Union o…

`social.usnonprofit_acluga_search.search` · `GET /search` · passed 3/3 live tests, ~1492 ms

Search all news and pages on the official website of American Civil Liberties Union of Georgia and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"surveillance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acluga_search.search",
  "inputs": {
    "search": "surveillance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.acluga.org.


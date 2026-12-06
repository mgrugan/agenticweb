# American Civil Liberties Union of Illinois

The official website of American Civil Liberties Union of Illinois: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aclu-il.org
- **API:** https://www.aclu-il.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Civil Liberties Union of Illinois

`social.usnonprofit_aclu_il_news.search` · `GET /posts` · passed 3/3 live tests, ~1931 ms

Latest news, announcements and notices published on the official website of American Civil Liberties Union of Illinois, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_il_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Civil Liberties Union of Illinois

`social.usnonprofit_aclu_il_pages.search` · `GET /pages` · passed 3/3 live tests, ~1635 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Civil Liberties Union of Illinois.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_il_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Civil Liberties Union o…

`social.usnonprofit_aclu_il_search.search` · `GET /search` · passed 3/3 live tests, ~2053 ms

Search all news and pages on the official website of American Civil Liberties Union of Illinois and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"review"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_il_search.search",
  "inputs": {
    "search": "review",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aclu-il.org.


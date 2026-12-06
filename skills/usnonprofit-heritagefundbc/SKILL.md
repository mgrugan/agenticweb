# Heritage Fund

The official website of Heritage Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://heritagefundbc.org
- **API:** https://heritagefundbc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Heritage Fund

`social.usnonprofit_heritage_news.search` · `GET /posts` · passed 3/3 live tests, ~1561 ms

Latest news, announcements and notices published on the official website of Heritage Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_heritage_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Heritage Fund

`social.usnonprofit_heritage_pages.search` · `GET /pages` · passed 3/3 live tests, ~1137 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Heritage Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_heritage_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Heritage Fund

`social.usnonprofit_heritage_search.search` · `GET /search` · passed 3/3 live tests, ~1960 ms

Search all news and pages on the official website of Heritage Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_heritage_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://heritagefundbc.org.


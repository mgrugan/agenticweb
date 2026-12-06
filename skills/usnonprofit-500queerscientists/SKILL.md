# 500 Queer Scientists

The official website of 500 Queer Scientists: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://500queerscientists.com
- **API:** https://500queerscientists.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 500 Queer Scientists

`social.usnonprofit_500queer_news.search` · `GET /posts` · passed 3/3 live tests, ~1875 ms

Latest news, announcements and notices published on the official website of 500 Queer Scientists, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_500queer_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 500 Queer Scientists

`social.usnonprofit_500queer_pages.search` · `GET /pages` · passed 3/3 live tests, ~1051 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 500 Queer Scientists.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_500queer_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 500 Queer Scientists

`social.usnonprofit_500queer_search.search` · `GET /search` · passed 3/3 live tests, ~1044 ms

Search all news and pages on the official website of 500 Queer Scientists and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bertulino"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_500queer_search.search",
  "inputs": {
    "search": "bertulino",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://500queerscientists.com.


# Interfaith Community Services of Pima County

The official website of Interfaith Community Services of Pima County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://icstucson.org
- **API:** https://icstucson.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Interfaith Community Services of Pima County

`social.usnonprofit_icstucso_news.search` · `GET /posts` · passed 3/3 live tests, ~1536 ms

Latest news, announcements and notices published on the official website of Interfaith Community Services of Pima County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icstucso_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Interfaith Community Services of Pima C…

`social.usnonprofit_icstucso_pages.search` · `GET /pages` · passed 3/3 live tests, ~1466 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Interfaith Community Services of Pima County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icstucso_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Interfaith Community Services of…

`social.usnonprofit_icstucso_search.search` · `GET /search` · passed 3/3 live tests, ~1534 ms

Search all news and pages on the official website of Interfaith Community Services of Pima County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"giveaway"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_icstucso_search.search",
  "inputs": {
    "search": "giveaway",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://icstucson.org.


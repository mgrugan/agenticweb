# Bainbridge Island Land Trust

The official website of Bainbridge Island Land Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bi-landtrust.org
- **API:** https://www.bi-landtrust.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bainbridge Island Land Trust

`social.usnonprofit_bi_landt_news.search` · `GET /posts` · passed 3/3 live tests, ~1059 ms

Latest news, announcements and notices published on the official website of Bainbridge Island Land Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bi_landt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bainbridge Island Land Trust

`social.usnonprofit_bi_landt_pages.search` · `GET /pages` · passed 3/3 live tests, ~1091 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bainbridge Island Land Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bi_landt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bainbridge Island Land Trust

`social.usnonprofit_bi_landt_search.search` · `GET /search` · passed 3/3 live tests, ~413 ms

Search all news and pages on the official website of Bainbridge Island Land Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"solstice"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bi_landt_search.search",
  "inputs": {
    "search": "solstice",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bi-landtrust.org.


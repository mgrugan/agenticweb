# Together We Cope

The official website of Together We Cope: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.togetherwecope.com
- **API:** https://www.togetherwecope.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Together We Cope

`social.usnonprofit_together_news.search` · `GET /posts` · passed 3/3 live tests, ~2659 ms

Latest news, announcements and notices published on the official website of Together We Cope, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_together_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Together We Cope

`social.usnonprofit_together_pages.search` · `GET /pages` · passed 3/3 live tests, ~1151 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Together We Cope.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_together_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Together We Cope

`social.usnonprofit_together_search.search` · `GET /search` · passed 3/3 live tests, ~1068 ms

Search all news and pages on the official website of Together We Cope and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"program"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_together_search.search",
  "inputs": {
    "search": "program",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.togetherwecope.com.


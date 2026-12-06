# Association of Professional Dog Trainers

The official website of Association of Professional Dog Trainers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://apdt.com
- **API:** https://apdt.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of Professional Dog Trainers

`social.usnonprofit_apdt_news.search` · `GET /posts` · passed 3/3 live tests, ~2060 ms

Latest news, announcements and notices published on the official website of Association of Professional Dog Trainers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apdt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of Professional Dog Trainers

`social.usnonprofit_apdt_pages.search` · `GET /pages` · passed 3/3 live tests, ~1482 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of Professional Dog Trainers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apdt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of Professional Dog …

`social.usnonprofit_apdt_search.search` · `GET /search` · passed 3/3 live tests, ~1554 ms

Search all news and pages on the official website of Association of Professional Dog Trainers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meditation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_apdt_search.search",
  "inputs": {
    "search": "meditation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://apdt.com.


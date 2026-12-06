# Alcohol Justice

The official website of Alcohol Justice: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://alcoholjustice.org
- **API:** https://alcoholjustice.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alcohol Justice

`social.usnonprofit_alcoholj_news.search` · `GET /posts` · passed 3/3 live tests, ~790 ms

Latest news, announcements and notices published on the official website of Alcohol Justice, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alcoholj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alcohol Justice

`social.usnonprofit_alcoholj_pages.search` · `GET /pages` · passed 3/3 live tests, ~544 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alcohol Justice.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alcoholj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alcohol Justice

`social.usnonprofit_alcoholj_search.search` · `GET /search` · passed 3/3 live tests, ~524 ms

Search all news and pages on the official website of Alcohol Justice and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remembering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_alcoholj_search.search",
  "inputs": {
    "search": "remembering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alcoholjustice.org.


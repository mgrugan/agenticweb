# National Organization for Rare Disorders

The official website of National Organization for Rare Disorders: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rarediseases.org
- **API:** https://www.rarediseases.org/wp-json/wp/v2
- **robots.txt:** 21 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Organization for Rare Disorders

`social.usnonprofit_raredise_news.search` · `GET /posts` · passed 3/3 live tests, ~1364 ms

Latest news, announcements and notices published on the official website of National Organization for Rare Disorders, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_raredise_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Organization for Rare Disorders

`social.usnonprofit_raredise_pages.search` · `GET /pages` · passed 3/3 live tests, ~426 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Organization for Rare Disorders.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_raredise_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Organization for Rare D…

`social.usnonprofit_raredise_search.search` · `GET /search` · passed 3/3 live tests, ~539 ms

Search all news and pages on the official website of National Organization for Rare Disorders and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appointments"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_raredise_search.search",
  "inputs": {
    "search": "appointments",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rarediseases.org.
Publishes llms.txt.


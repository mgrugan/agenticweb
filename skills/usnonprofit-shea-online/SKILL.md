# Society for Healthcare Epidemiology of America

The official website of Society for Healthcare Epidemiology of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://shea-online.org
- **API:** https://shea-online.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Society for Healthcare Epidemiology of Ame…

`social.usnonprofit_shea_onl_news.search` · `GET /posts` · passed 3/3 live tests, ~1078 ms

Latest news, announcements and notices published on the official website of Society for Healthcare Epidemiology of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shea_onl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Society for Healthcare Epidemiology of …

`social.usnonprofit_shea_onl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1293 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Society for Healthcare Epidemiology of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shea_onl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Society for Healthcare Epidemiol…

`social.usnonprofit_shea_onl_search.search` · `GET /search` · passed 3/3 live tests, ~789 ms

Search all news and pages on the official website of Society for Healthcare Epidemiology of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"considerations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shea_onl_search.search",
  "inputs": {
    "search": "considerations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://shea-online.org.


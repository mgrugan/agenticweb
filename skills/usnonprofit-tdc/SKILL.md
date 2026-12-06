# Type Directors Club

The official website of Type Directors Club: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.tdc.org
- **API:** https://www.tdc.org/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 2s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Type Directors Club

`social.usnonprofit_tdc_news.search` · `GET /posts` · passed 3/3 live tests, ~1492 ms

Latest news, announcements and notices published on the official website of Type Directors Club, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tdc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Type Directors Club

`social.usnonprofit_tdc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1017 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Type Directors Club.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tdc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Type Directors Club

`social.usnonprofit_tdc_search.search` · `GET /search` · passed 3/3 live tests, ~743 ms

Search all news and pages on the official website of Type Directors Club and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"competition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_tdc_search.search",
  "inputs": {
    "search": "competition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.tdc.org.


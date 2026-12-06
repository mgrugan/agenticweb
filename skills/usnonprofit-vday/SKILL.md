# V-Day

The official website of V-Day: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.vday.org
- **API:** https://www.vday.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from V-Day

`social.usnonprofit_vday_news.search` · `GET /posts` · passed 3/3 live tests, ~2193 ms

Latest news, announcements and notices published on the official website of V-Day, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vday_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of V-Day

`social.usnonprofit_vday_pages.search` · `GET /pages` · passed 3/3 live tests, ~2143 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of V-Day.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vday_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of V-Day

`social.usnonprofit_vday_search.search` · `GET /search` · passed 3/3 live tests, ~1676 ms

Search all news and pages on the official website of V-Day and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"coordinator"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vday_search.search",
  "inputs": {
    "search": "coordinator",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vday.org.
Publishes llms.txt.


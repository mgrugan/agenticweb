# Jewish Family & Community Services East Bay

The official website of Jewish Family & Community Services East Bay: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jfcs-eastbay.org
- **API:** https://jfcs-eastbay.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Family & Community Services East Bay

`social.usnonprofit_jfcs_eas_news.search` · `GET /posts` · passed 3/3 live tests, ~1284 ms

Latest news, announcements and notices published on the official website of Jewish Family & Community Services East Bay, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_eas_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Family & Community Services East…

`social.usnonprofit_jfcs_eas_pages.search` · `GET /pages` · passed 3/3 live tests, ~1739 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Family & Community Services East Bay.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_eas_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Family & Community Servic…

`social.usnonprofit_jfcs_eas_search.search` · `GET /search` · passed 3/3 live tests, ~2562 ms

Search all news and pages on the official website of Jewish Family & Community Services East Bay and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_eas_search.search",
  "inputs": {
    "search": "celebrate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jfcs-eastbay.org.
Publishes llms.txt.


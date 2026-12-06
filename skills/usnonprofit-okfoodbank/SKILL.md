# Community Food Bank of Eastern Oklahoma

The official website of Community Food Bank of Eastern Oklahoma: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://okfoodbank.org
- **API:** https://okfoodbank.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Food Bank of Eastern Oklahoma

`social.usnonprofit_okfoodba_news.search` · `GET /posts` · passed 3/3 live tests, ~866 ms

Latest news, announcements and notices published on the official website of Community Food Bank of Eastern Oklahoma, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_okfoodba_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Food Bank of Eastern Oklahoma

`social.usnonprofit_okfoodba_pages.search` · `GET /pages` · passed 3/3 live tests, ~605 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Food Bank of Eastern Oklahoma.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_okfoodba_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Food Bank of Eastern O…

`social.usnonprofit_okfoodba_search.search` · `GET /search` · passed 3/3 live tests, ~620 ms

Search all news and pages on the official website of Community Food Bank of Eastern Oklahoma and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"marcello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_okfoodba_search.search",
  "inputs": {
    "search": "marcello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://okfoodbank.org.
Publishes llms.txt.


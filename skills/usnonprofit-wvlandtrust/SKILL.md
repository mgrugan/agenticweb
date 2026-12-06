# West Virginia Land Trust

The official website of West Virginia Land Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wvlandtrust.org
- **API:** https://www.wvlandtrust.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from West Virginia Land Trust

`social.usnonprofit_wvlandtr_news.search` · `GET /posts` · passed 3/3 live tests, ~3388 ms

Latest news, announcements and notices published on the official website of West Virginia Land Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wvlandtr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of West Virginia Land Trust

`social.usnonprofit_wvlandtr_pages.search` · `GET /pages` · passed 3/3 live tests, ~2401 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of West Virginia Land Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wvlandtr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of West Virginia Land Trust

`social.usnonprofit_wvlandtr_search.search` · `GET /search` · passed 3/3 live tests, ~2232 ms

Search all news and pages on the official website of West Virginia Land Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sustainability"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wvlandtr_search.search",
  "inputs": {
    "search": "sustainability",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wvlandtrust.org.
Publishes llms.txt.


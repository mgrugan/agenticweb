# Adams County Sheriff's Office

The official website of Adams County Sheriff's Office (Brighton, CO): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://adamssheriffco.gov
- **API:** https://adamssheriffco.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Adams County Sheriff's Office

`government.usgov_adamssheriffco_news.search` · `GET /posts` · passed 3/3 live tests, ~1902 ms

Latest news, announcements and notices published on the official website of Adams County Sheriff's Office (Brighton, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_adamssheriffco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Adams County Sheriff's Office

`government.usgov_adamssheriffco_pages.search` · `GET /pages` · passed 3/3 live tests, ~5703 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Adams County Sheriff's Office (Brighton, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_adamssheriffco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Adams County Sheriff's Office

`government.usgov_adamssheriffco_search.search` · `GET /search` · passed 3/3 live tests, ~3329 ms

Search all news and pages on the official website of Adams County Sheriff's Office (Brighton, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"investigates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_adamssheriffco_search.search",
  "inputs": {
    "search": "investigates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://adamssheriffco.gov.


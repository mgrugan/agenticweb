# Davis County Iowa

The official website of Davis County Iowa (Bloomfied, IA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.daviscountyiowa.gov
- **API:** https://www.daviscountyiowa.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Davis County Iowa

`government.usgov_daviscountyiow_news.search` · `GET /posts` · passed 3/3 live tests, ~1059 ms

Latest news, announcements and notices published on the official website of Davis County Iowa (Bloomfied, IA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_daviscountyiow_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Davis County Iowa

`government.usgov_daviscountyiow_pages.search` · `GET /pages` · passed 3/3 live tests, ~550 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Davis County Iowa (Bloomfied, IA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_daviscountyiow_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Davis County Iowa

`government.usgov_daviscountyiow_search.search` · `GET /search` · passed 3/3 live tests, ~861 ms

Search all news and pages on the official website of Davis County Iowa (Bloomfied, IA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"historical"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_daviscountyiow_search.search",
  "inputs": {
    "search": "historical",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.daviscountyiowa.gov.


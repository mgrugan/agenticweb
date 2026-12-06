# Lake County Clerk of the Circuit Court and Comptroller

The official website of Lake County Clerk of the Circuit Court and Comptroller (Tavares, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.lakecountyclerkfl.gov
- **API:** https://www.lakecountyclerkfl.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake County Clerk of the Circuit Court and…

`government.usgov_lakecountycler_news.search` · `GET /posts` · passed 3/3 live tests, ~1109 ms

Latest news, announcements and notices published on the official website of Lake County Clerk of the Circuit Court and Comptroller (Tavares, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_lakecountycler_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake County Clerk of the Circuit Court …

`government.usgov_lakecountycler_pages.search` · `GET /pages` · passed 3/3 live tests, ~1266 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake County Clerk of the Circuit Court and Comptroller (Tavares, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_lakecountycler_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake County Clerk of the Circuit…

`government.usgov_lakecountycler_search.search` · `GET /search` · passed 3/3 live tests, ~337 ms

Search all news and pages on the official website of Lake County Clerk of the Circuit Court and Comptroller (Tavares, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"notice"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_lakecountycler_search.search",
  "inputs": {
    "search": "notice",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lakecountyclerkfl.gov.


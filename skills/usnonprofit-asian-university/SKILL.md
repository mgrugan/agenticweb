# Asian University for Women Support Foundation

The official website of Asian University for Women Support Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://asian-university.org
- **API:** https://asian-university.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Asian University for Women Support Foundation

`social.usnonprofit_asian_un_news.search` · `GET /posts` · passed 3/3 live tests, ~730 ms

Latest news, announcements and notices published on the official website of Asian University for Women Support Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asian_un_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Asian University for Women Support Foun…

`social.usnonprofit_asian_un_pages.search` · `GET /pages` · passed 3/3 live tests, ~1281 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Asian University for Women Support Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asian_un_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Asian University for Women Suppo…

`social.usnonprofit_asian_un_search.search` · `GET /search` · passed 3/3 live tests, ~1159 ms

Search all news and pages on the official website of Asian University for Women Support Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"build"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_asian_un_search.search",
  "inputs": {
    "search": "build",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://asian-university.org.


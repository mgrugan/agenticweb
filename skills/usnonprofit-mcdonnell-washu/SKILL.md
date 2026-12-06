# McDonnell International Scholars Academy

The official website of McDonnell International Scholars Academy: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://mcdonnell.washu.edu
- **API:** https://mcdonnell.washu.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from McDonnell International Scholars Academy

`social.usnonprofit_mcdonnel_news.search` · `GET /posts` · passed 3/3 live tests, ~553 ms

Latest news, announcements and notices published on the official website of McDonnell International Scholars Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mcdonnel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of McDonnell International Scholars Academy

`social.usnonprofit_mcdonnel_pages.search` · `GET /pages` · passed 3/3 live tests, ~835 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of McDonnell International Scholars Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mcdonnel_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of McDonnell International Scholars…

`social.usnonprofit_mcdonnel_search.search` · `GET /search` · passed 3/3 live tests, ~729 ms

Search all news and pages on the official website of McDonnell International Scholars Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"receives"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mcdonnel_search.search",
  "inputs": {
    "search": "receives",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mcdonnell.washu.edu.


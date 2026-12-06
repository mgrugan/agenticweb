# American Press Institute

The official website of American Press Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.americanpressinstitute.org
- **API:** https://www.americanpressinstitute.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Press Institute

`social.usnonprofit_american_news.search` · `GET /posts` · passed 3/3 live tests, ~497 ms

Latest news, announcements and notices published on the official website of American Press Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_american_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Press Institute

`social.usnonprofit_american_pages.search` · `GET /pages` · passed 3/3 live tests, ~729 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Press Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_american_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Press Institute

`social.usnonprofit_american_search.search` · `GET /search` · passed 3/3 live tests, ~459 ms

Search all news and pages on the official website of American Press Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"journalism"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_american_search.search",
  "inputs": {
    "search": "journalism",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.americanpressinstitute.org.


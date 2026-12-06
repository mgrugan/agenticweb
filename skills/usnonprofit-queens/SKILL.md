# Queens University of Charlotte

The official website of Queens University of Charlotte: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.queens.edu
- **API:** https://www.queens.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Queens University of Charlotte

`social.usnonprofit_queens_news.search` · `GET /posts` · passed 3/3 live tests, ~1174 ms

Latest news, announcements and notices published on the official website of Queens University of Charlotte, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_queens_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Queens University of Charlotte

`social.usnonprofit_queens_pages.search` · `GET /pages` · passed 3/3 live tests, ~1102 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Queens University of Charlotte.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_queens_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Queens University of Charlotte

`social.usnonprofit_queens_search.search` · `GET /search` · passed 3/3 live tests, ~1127 ms

Search all news and pages on the official website of Queens University of Charlotte and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"university"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_queens_search.search",
  "inputs": {
    "search": "university",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.queens.edu.
Publishes llms.txt.


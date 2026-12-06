# Pittsburgh Institute of Mortuary Science

The official website of Pittsburgh Institute of Mortuary Science: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pims.edu
- **API:** https://pims.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pittsburgh Institute of Mortuary Science

`social.usnonprofit_pims_news.search` · `GET /posts` · passed 3/3 live tests, ~1291 ms

Latest news, announcements and notices published on the official website of Pittsburgh Institute of Mortuary Science, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pims_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pittsburgh Institute of Mortuary Science

`social.usnonprofit_pims_pages.search` · `GET /pages` · passed 3/3 live tests, ~1062 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pittsburgh Institute of Mortuary Science.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pims_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pittsburgh Institute of Mortuary…

`social.usnonprofit_pims_search.search` · `GET /search` · passed 3/3 live tests, ~1735 ms

Search all news and pages on the official website of Pittsburgh Institute of Mortuary Science and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mascarello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pims_search.search",
  "inputs": {
    "search": "mascarello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pims.edu.
Publishes llms.txt.


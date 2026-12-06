# Southern California University of Health Sciences

The official website of Southern California University of Health Sciences: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.scuhs.edu
- **API:** https://www.scuhs.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Southern California University of Health S…

`social.usnonprofit_scuhs_news.search` · `GET /posts` · passed 3/3 live tests, ~2457 ms

Latest news, announcements and notices published on the official website of Southern California University of Health Sciences, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scuhs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Southern California University of Healt…

`social.usnonprofit_scuhs_pages.search` · `GET /pages` · passed 3/3 live tests, ~2000 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Southern California University of Health Sciences.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scuhs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Southern California University o…

`social.usnonprofit_scuhs_search.search` · `GET /search` · passed 3/3 live tests, ~2820 ms

Search all news and pages on the official website of Southern California University of Health Sciences and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"accelerated"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_scuhs_search.search",
  "inputs": {
    "search": "accelerated",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.scuhs.edu.
Publishes llms.txt.


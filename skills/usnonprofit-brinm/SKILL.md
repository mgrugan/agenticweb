# Biomedical Research Institute of New Mexico

The official website of Biomedical Research Institute of New Mexico: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.brinm.org
- **API:** https://www.brinm.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Biomedical Research Institute of New Mexico

`social.usnonprofit_brinm_news.search` · `GET /posts` · passed 3/3 live tests, ~1041 ms

Latest news, announcements and notices published on the official website of Biomedical Research Institute of New Mexico, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_brinm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Biomedical Research Institute of New Me…

`social.usnonprofit_brinm_pages.search` · `GET /pages` · passed 3/3 live tests, ~549 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Biomedical Research Institute of New Mexico.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_brinm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Biomedical Research Institute of…

`social.usnonprofit_brinm_search.search` · `GET /search` · passed 3/3 live tests, ~230 ms

Search all news and pages on the official website of Biomedical Research Institute of New Mexico and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"catherine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_brinm_search.search",
  "inputs": {
    "search": "catherine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brinm.org.


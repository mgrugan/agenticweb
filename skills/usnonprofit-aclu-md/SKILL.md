# ACLU Foundation of Maryland

The official website of ACLU Foundation of Maryland: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aclu-md.org
- **API:** https://www.aclu-md.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ACLU Foundation of Maryland

`social.usnonprofit_aclu_md_news.search` · `GET /posts` · passed 3/3 live tests, ~1957 ms

Latest news, announcements and notices published on the official website of ACLU Foundation of Maryland, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_md_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ACLU Foundation of Maryland

`social.usnonprofit_aclu_md_pages.search` · `GET /pages` · passed 3/3 live tests, ~1624 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ACLU Foundation of Maryland.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_md_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ACLU Foundation of Maryland

`social.usnonprofit_aclu_md_search.search` · `GET /search` · passed 3/3 live tests, ~2302 ms

Search all news and pages on the official website of ACLU Foundation of Maryland and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"liberties"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aclu_md_search.search",
  "inputs": {
    "search": "liberties",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aclu-md.org.


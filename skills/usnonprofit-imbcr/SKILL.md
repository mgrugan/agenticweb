# Institute for Myeloma & Bone Cancer Research

The official website of Institute for Myeloma & Bone Cancer Research: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://imbcr.org
- **API:** https://imbcr.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Institute for Myeloma & Bone Cancer Research

`social.usnonprofit_imbcr_news.search` · `GET /posts` · passed 3/3 live tests, ~2528 ms

Latest news, announcements and notices published on the official website of Institute for Myeloma & Bone Cancer Research, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_imbcr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Institute for Myeloma & Bone Cancer Res…

`social.usnonprofit_imbcr_pages.search` · `GET /pages` · passed 3/3 live tests, ~3088 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Institute for Myeloma & Bone Cancer Research.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_imbcr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Institute for Myeloma & Bone Can…

`social.usnonprofit_imbcr_search.search` · `GET /search` · passed 3/3 live tests, ~2608 ms

Search all news and pages on the official website of Institute for Myeloma & Bone Cancer Research and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"multiple"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_imbcr_search.search",
  "inputs": {
    "search": "multiple",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://imbcr.org.


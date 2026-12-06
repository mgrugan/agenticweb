# Apraxia KIDS

The official website of Apraxia KIDS: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.apraxia-kids.org
- **API:** https://www.apraxia-kids.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Apraxia KIDS

`social.usnonprofit_apraxia_news.search` · `GET /posts` · passed 3/3 live tests, ~2931 ms

Latest news, announcements and notices published on the official website of Apraxia KIDS, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apraxia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Apraxia KIDS

`social.usnonprofit_apraxia_pages.search` · `GET /pages` · passed 3/3 live tests, ~2260 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Apraxia KIDS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apraxia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Apraxia KIDS

`social.usnonprofit_apraxia_search.search` · `GET /search` · passed 3/3 live tests, ~2006 ms

Search all news and pages on the official website of Apraxia KIDS and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ongoing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_apraxia_search.search",
  "inputs": {
    "search": "ongoing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.apraxia-kids.org.


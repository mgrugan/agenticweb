# Lab/Shul

The official website of Lab/Shul: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.labshul.org
- **API:** https://www.labshul.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lab/Shul

`social.usnonprofit_labshul_news.search` · `GET /posts` · passed 3/3 live tests, ~2120 ms

Latest news, announcements and notices published on the official website of Lab/Shul, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_labshul_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lab/Shul

`social.usnonprofit_labshul_pages.search` · `GET /pages` · passed 3/3 live tests, ~1790 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lab/Shul.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_labshul_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lab/Shul

`social.usnonprofit_labshul_search.search` · `GET /search` · passed 3/3 live tests, ~1132 ms

Search all news and pages on the official website of Lab/Shul and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"invitation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_labshul_search.search",
  "inputs": {
    "search": "invitation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.labshul.org.


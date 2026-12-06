# Academy Del Sol Inc. (90199)

The official website of Academy Del Sol Inc. (90199) (Tucson, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://academydelsol.com
- **API:** https://academydelsol.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Academy Del Sol Inc. (90199)

`education.usk12_academydelsol_news.search` · `GET /posts` · passed 3/3 live tests, ~3526 ms

Latest news, announcements and notices published on the official website of Academy Del Sol Inc. (90199) (Tucson, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_academydelsol_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Academy Del Sol Inc. (90199)

`education.usk12_academydelsol_pages.search` · `GET /pages` · passed 3/3 live tests, ~5110 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Academy Del Sol Inc. (90199) (Tucson, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_academydelsol_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Academy Del Sol Inc. (90199)

`education.usk12_academydelsol_search.search` · `GET /search` · passed 3/3 live tests, ~2398 ms

Search all news and pages on the official website of Academy Del Sol Inc. (90199) (Tucson, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"artistic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_academydelsol_search.search",
  "inputs": {
    "search": "artistic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://academydelsol.com.


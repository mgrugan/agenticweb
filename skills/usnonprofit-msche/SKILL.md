# Middle States Commission on Higher Education

The official website of Middle States Commission on Higher Education: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.msche.org
- **API:** https://www.msche.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 900s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Middle States Commission on Higher Education

`social.usnonprofit_msche_news.search` · `GET /posts` · passed 3/3 live tests, ~2658 ms

Latest news, announcements and notices published on the official website of Middle States Commission on Higher Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_msche_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Middle States Commission on Higher Educ…

`social.usnonprofit_msche_pages.search` · `GET /pages` · passed 3/3 live tests, ~1992 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Middle States Commission on Higher Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_msche_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Middle States Commission on High…

`social.usnonprofit_msche_search.search` · `GET /search` · passed 3/3 live tests, ~3059 ms

Search all news and pages on the official website of Middle States Commission on Higher Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"accreditor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_msche_search.search",
  "inputs": {
    "search": "accreditor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.msche.org.


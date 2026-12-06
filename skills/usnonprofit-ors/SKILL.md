# Orthopaedic Research Society

The official website of Orthopaedic Research Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ors.org
- **API:** https://www.ors.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Orthopaedic Research Society

`social.usnonprofit_ors_news.search` · `GET /posts` · passed 3/3 live tests, ~638 ms

Latest news, announcements and notices published on the official website of Orthopaedic Research Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ors_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Orthopaedic Research Society

`social.usnonprofit_ors_pages.search` · `GET /pages` · passed 3/3 live tests, ~338 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Orthopaedic Research Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ors_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Orthopaedic Research Society

`social.usnonprofit_ors_search.search` · `GET /search` · passed 3/3 live tests, ~446 ms

Search all news and pages on the official website of Orthopaedic Research Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"junxuan"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ors_search.search",
  "inputs": {
    "search": "junxuan",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ors.org.


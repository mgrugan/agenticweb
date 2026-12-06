# Ranken Jordan – A Pediatric Specialty Hospital

The official website of Ranken Jordan – A Pediatric Specialty Hospital: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://rankenjordan.org
- **API:** https://rankenjordan.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ranken Jordan – A Pediatric Specialty Hosp…

`health.ushospital_rankenjor_news.search` · `GET /posts` · passed 3/3 live tests, ~1988 ms

Latest news, announcements and notices published on the official website of Ranken Jordan – A Pediatric Specialty Hospital, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_rankenjor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ranken Jordan – A Pediatric Specialty H…

`health.ushospital_rankenjor_pages.search` · `GET /pages` · passed 3/3 live tests, ~1262 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ranken Jordan – A Pediatric Specialty Hospital.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_rankenjor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ranken Jordan – A Pediatric Spec…

`health.ushospital_rankenjor_search.search` · `GET /search` · passed 3/3 live tests, ~539 ms

Search all news and pages on the official website of Ranken Jordan – A Pediatric Specialty Hospital and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lasting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_rankenjor_search.search",
  "inputs": {
    "search": "lasting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rankenjordan.org.


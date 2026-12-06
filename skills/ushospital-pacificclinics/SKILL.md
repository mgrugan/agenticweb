# Pacific Clinics

The official website of Pacific Clinics: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://www.pacificclinics.org
- **API:** https://www.pacificclinics.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pacific Clinics

`health.ushospital_pacificcl_news.search` · `GET /posts` · passed 3/3 live tests, ~716 ms

Latest news, announcements and notices published on the official website of Pacific Clinics, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_pacificcl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pacific Clinics

`health.ushospital_pacificcl_pages.search` · `GET /pages` · passed 3/3 live tests, ~163 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pacific Clinics.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_pacificcl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pacific Clinics

`health.ushospital_pacificcl_search.search` · `GET /search` · passed 3/3 live tests, ~751 ms

Search all news and pages on the official website of Pacific Clinics and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supporting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_pacificcl_search.search",
  "inputs": {
    "search": "supporting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pacificclinics.org.


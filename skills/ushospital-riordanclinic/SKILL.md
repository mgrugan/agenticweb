# Riordan Clinic

The official website of Riordan Clinic: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://riordanclinic.org
- **API:** https://riordanclinic.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Riordan Clinic

`health.ushospital_riordancl_news.search` · `GET /posts` · passed 3/3 live tests, ~1231 ms

Latest news, announcements and notices published on the official website of Riordan Clinic, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_riordancl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Riordan Clinic

`health.ushospital_riordancl_pages.search` · `GET /pages` · passed 3/3 live tests, ~393 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Riordan Clinic.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_riordancl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Riordan Clinic

`health.ushospital_riordancl_search.search` · `GET /search` · passed 3/3 live tests, ~728 ms

Search all news and pages on the official website of Riordan Clinic and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"letter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_riordancl_search.search",
  "inputs": {
    "search": "letter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://riordanclinic.org.
Publishes llms.txt.


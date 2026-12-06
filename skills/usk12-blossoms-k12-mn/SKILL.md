# Blooming Prairie Public Schools

The official website of Blooming Prairie Public Schools (Blooming Prairie, MN): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://blossoms.k12.mn.us
- **API:** https://blossoms.k12.mn.us/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blooming Prairie Public Schools

`education.usk12_blossoms_k12_m_news.search` · `GET /posts` · passed 3/3 live tests, ~1420 ms

Latest news, announcements and notices published on the official website of Blooming Prairie Public Schools (Blooming Prairie, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_blossoms_k12_m_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blooming Prairie Public Schools

`education.usk12_blossoms_k12_m_pages.search` · `GET /pages` · passed 3/3 live tests, ~851 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blooming Prairie Public Schools (Blooming Prairie, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_blossoms_k12_m_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blooming Prairie Public Schools

`education.usk12_blossoms_k12_m_search.search` · `GET /search` · passed 3/3 live tests, ~4483 ms

Search all news and pages on the official website of Blooming Prairie Public Schools (Blooming Prairie, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"activities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_blossoms_k12_m_search.search",
  "inputs": {
    "search": "activities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://blossoms.k12.mn.us.


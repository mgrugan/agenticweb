# Berkley School of Nursing

The official website of Berkley School of Nursing: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://nursing.georgetown.edu
- **API:** https://nursing.georgetown.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Berkley School of Nursing

`education.usschool_nursing_geo_news.search` · `GET /posts` · passed 3/3 live tests, ~1017 ms

Latest news, announcements and notices published on the official website of Berkley School of Nursing, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_nursing_geo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Berkley School of Nursing

`education.usschool_nursing_geo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1064 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Berkley School of Nursing.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_nursing_geo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Berkley School of Nursing

`education.usschool_nursing_geo_search.search` · `GET /search` · passed 3/3 live tests, ~1060 ms

Search all news and pages on the official website of Berkley School of Nursing and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fellowship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_nursing_geo_search.search",
  "inputs": {
    "search": "fellowship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nursing.georgetown.edu.


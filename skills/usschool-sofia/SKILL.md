# Sofia University

The official website of Sofia University: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.sofia.edu
- **API:** https://www.sofia.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sofia University

`education.usschool_sofia_news.search` · `GET /posts` · passed 3/3 live tests, ~860 ms

Latest news, announcements and notices published on the official website of Sofia University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_sofia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sofia University

`education.usschool_sofia_pages.search` · `GET /pages` · passed 3/3 live tests, ~1108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sofia University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_sofia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sofia University

`education.usschool_sofia_search.search` · `GET /search` · passed 3/3 live tests, ~1446 ms

Search all news and pages on the official website of Sofia University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"certificate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_sofia_search.search",
  "inputs": {
    "search": "certificate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sofia.edu.
Publishes llms.txt.


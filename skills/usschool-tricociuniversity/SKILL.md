# Tricoci University of Beauty Culture

The official website of Tricoci University of Beauty Culture: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.tricociuniversity.edu
- **API:** https://www.tricociuniversity.edu/wp-json/wp/v2
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tricoci University of Beauty Culture

`education.usschool_tricociuniv_news.search` · `GET /posts` · passed 3/3 live tests, ~1395 ms

Latest news, announcements and notices published on the official website of Tricoci University of Beauty Culture, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tricociuniv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tricoci University of Beauty Culture

`education.usschool_tricociuniv_pages.search` · `GET /pages` · passed 3/3 live tests, ~1096 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tricoci University of Beauty Culture.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tricociuniv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tricoci University of Beauty Cul…

`education.usschool_tricociuniv_search.search` · `GET /search` · passed 3/3 live tests, ~1285 ms

Search all news and pages on the official website of Tricoci University of Beauty Culture and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"esthetics"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_tricociuniv_search.search",
  "inputs": {
    "search": "esthetics",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.tricociuniversity.edu.
Publishes llms.txt.


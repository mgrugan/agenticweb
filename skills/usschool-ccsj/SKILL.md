# Calumet College of St. Joseph

The official website of Calumet College of St. Joseph: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ccsj.edu
- **API:** https://www.ccsj.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Calumet College of St. Joseph

`education.usschool_ccsj_news.search` · `GET /posts` · passed 3/3 live tests, ~2566 ms

Latest news, announcements and notices published on the official website of Calumet College of St. Joseph, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ccsj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Calumet College of St. Joseph

`education.usschool_ccsj_pages.search` · `GET /pages` · passed 3/3 live tests, ~2335 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Calumet College of St. Joseph.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ccsj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Calumet College of St. Joseph

`education.usschool_ccsj_search.search` · `GET /search` · passed 3/3 live tests, ~4381 ms

Search all news and pages on the official website of Calumet College of St. Joseph and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"endowment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_ccsj_search.search",
  "inputs": {
    "search": "endowment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ccsj.edu.


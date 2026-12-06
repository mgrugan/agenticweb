# Mason Gross School of the Arts

The official website of Mason Gross School of the Arts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.masongross.rutgers.edu
- **API:** https://www.masongross.rutgers.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mason Gross School of the Arts

`education.usschool_masongross_news.search` · `GET /posts` · passed 3/3 live tests, ~1737 ms

Latest news, announcements and notices published on the official website of Mason Gross School of the Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_masongross_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mason Gross School of the Arts

`education.usschool_masongross_pages.search` · `GET /pages` · passed 3/3 live tests, ~1809 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mason Gross School of the Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_masongross_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mason Gross School of the Arts

`education.usschool_masongross_search.search` · `GET /search` · passed 3/3 live tests, ~1045 ms

Search all news and pages on the official website of Mason Gross School of the Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_masongross_search.search",
  "inputs": {
    "search": "collaborate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.masongross.rutgers.edu.


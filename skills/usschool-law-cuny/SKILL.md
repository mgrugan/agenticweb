# CUNY School of Law

The official website of CUNY School of Law: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.law.cuny.edu
- **API:** https://www.law.cuny.edu/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CUNY School of Law

`education.usschool_law_cuny_news.search` · `GET /posts` · passed 3/3 live tests, ~1165 ms

Latest news, announcements and notices published on the official website of CUNY School of Law, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_law_cuny_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CUNY School of Law

`education.usschool_law_cuny_pages.search` · `GET /pages` · passed 3/3 live tests, ~1070 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CUNY School of Law.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_law_cuny_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CUNY School of Law

`education.usschool_law_cuny_search.search` · `GET /search` · passed 3/3 live tests, ~1069 ms

Search all news and pages on the official website of CUNY School of Law and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"statements"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_law_cuny_search.search",
  "inputs": {
    "search": "statements",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.law.cuny.edu.


# Fredric G. Levin College of Law

The official website of Fredric G. Levin College of Law: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://law.ufl.edu
- **API:** https://law.ufl.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fredric G. Levin College of Law

`education.usschool_law_ufl_news.search` · `GET /posts` · passed 3/3 live tests, ~2314 ms

Latest news, announcements and notices published on the official website of Fredric G. Levin College of Law, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_law_ufl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fredric G. Levin College of Law

`education.usschool_law_ufl_pages.search` · `GET /pages` · passed 3/3 live tests, ~2185 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fredric G. Levin College of Law.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_law_ufl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fredric G. Levin College of Law

`education.usschool_law_ufl_search.search` · `GET /search` · passed 3/3 live tests, ~1806 ms

Search all news and pages on the official website of Fredric G. Levin College of Law and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"inaugural"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_law_ufl_search.search",
  "inputs": {
    "search": "inaugural",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://law.ufl.edu.


# Contra Costa College

The official website of Contra Costa College: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.contracosta.edu
- **API:** https://www.contracosta.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Contra Costa College

`education.usschool_contracosta_news.search` · `GET /posts` · passed 3/3 live tests, ~1097 ms

Latest news, announcements and notices published on the official website of Contra Costa College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_contracosta_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Contra Costa College

`education.usschool_contracosta_pages.search` · `GET /pages` · passed 3/3 live tests, ~1060 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Contra Costa College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_contracosta_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Contra Costa College

`education.usschool_contracosta_search.search` · `GET /search` · passed 3/3 live tests, ~1130 ms

Search all news and pages on the official website of Contra Costa College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"prestigious"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_contracosta_search.search",
  "inputs": {
    "search": "prestigious",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.contracosta.edu.


# USC School of Dramatic Arts

The official website of USC School of Dramatic Arts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://dramaticarts.usc.edu
- **API:** https://dramaticarts.usc.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from USC School of Dramatic Arts

`education.usschool_dramaticart_news.search` · `GET /posts` · passed 3/3 live tests, ~991 ms

Latest news, announcements and notices published on the official website of USC School of Dramatic Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_dramaticart_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of USC School of Dramatic Arts

`education.usschool_dramaticart_pages.search` · `GET /pages` · passed 3/3 live tests, ~1103 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of USC School of Dramatic Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_dramaticart_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of USC School of Dramatic Arts

`education.usschool_dramaticart_search.search` · `GET /search` · passed 3/3 live tests, ~1040 ms

Search all news and pages on the official website of USC School of Dramatic Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"alumni"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_dramaticart_search.search",
  "inputs": {
    "search": "alumni",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dramaticarts.usc.edu.


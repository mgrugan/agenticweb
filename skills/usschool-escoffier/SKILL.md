# Auguste Escoffier School of Culinary Arts

The official website of Auguste Escoffier School of Culinary Arts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.escoffier.edu
- **API:** https://www.escoffier.edu/wp-json/wp/v2
- **robots.txt:** 174 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Auguste Escoffier School of Culinary Arts

`education.usschool_escoffier_news.search` · `GET /posts` · passed 3/3 live tests, ~1034 ms

Latest news, announcements and notices published on the official website of Auguste Escoffier School of Culinary Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_escoffier_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Auguste Escoffier School of Culinary Arts

`education.usschool_escoffier_pages.search` · `GET /pages` · passed 3/3 live tests, ~1170 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Auguste Escoffier School of Culinary Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_escoffier_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Auguste Escoffier School of Culi…

`education.usschool_escoffier_search.search` · `GET /search` · passed 3/3 live tests, ~725 ms

Search all news and pages on the official website of Auguste Escoffier School of Culinary Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"restaurant"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_escoffier_search.search",
  "inputs": {
    "search": "restaurant",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.escoffier.edu.


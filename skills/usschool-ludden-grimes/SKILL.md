# Bishop Ludden-Grimes Junior/Senior High School

The official website of Bishop Ludden-Grimes Junior/Senior High School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://ludden-grimes.org
- **API:** https://ludden-grimes.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bishop Ludden-Grimes Junior/Senior High Sc…

`education.usschool_ludden_grim_news.search` · `GET /posts` · passed 3/3 live tests, ~1767 ms

Latest news, announcements and notices published on the official website of Bishop Ludden-Grimes Junior/Senior High School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ludden_grim_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bishop Ludden-Grimes Junior/Senior High…

`education.usschool_ludden_grim_pages.search` · `GET /pages` · passed 3/3 live tests, ~1806 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bishop Ludden-Grimes Junior/Senior High School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ludden_grim_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bishop Ludden-Grimes Junior/Seni…

`education.usschool_ludden_grim_search.search` · `GET /search` · passed 3/3 live tests, ~1744 ms

Search all news and pages on the official website of Bishop Ludden-Grimes Junior/Senior High School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"october"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_ludden_grim_search.search",
  "inputs": {
    "search": "october",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ludden-grimes.org.


# Franklin School District

The official website of Franklin School District (North Franklin, CT): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.franklinschoolct.org
- **API:** https://www.franklinschoolct.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Franklin School District

`education.usk12_franklinschool_news.search` · `GET /posts` · passed 3/3 live tests, ~880 ms

Latest news, announcements and notices published on the official website of Franklin School District (North Franklin, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_franklinschool_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Franklin School District

`education.usk12_franklinschool_pages.search` · `GET /pages` · passed 3/3 live tests, ~815 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Franklin School District (North Franklin, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_franklinschool_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Franklin School District

`education.usk12_franklinschool_search.search` · `GET /search` · passed 3/3 live tests, ~647 ms

Search all news and pages on the official website of Franklin School District (North Franklin, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strategic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_franklinschool_search.search",
  "inputs": {
    "search": "strategic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.franklinschoolct.org.


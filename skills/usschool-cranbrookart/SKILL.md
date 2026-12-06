# Cranbrook Academy of Art

The official website of Cranbrook Academy of Art: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://cranbrookart.edu
- **API:** https://cranbrookart.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cranbrook Academy of Art

`education.usschool_cranbrookar_news.search` · `GET /posts` · passed 3/3 live tests, ~2084 ms

Latest news, announcements and notices published on the official website of Cranbrook Academy of Art, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_cranbrookar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cranbrook Academy of Art

`education.usschool_cranbrookar_pages.search` · `GET /pages` · passed 3/3 live tests, ~2846 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cranbrook Academy of Art.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_cranbrookar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cranbrook Academy of Art

`education.usschool_cranbrookar_search.search` · `GET /search` · passed 3/3 live tests, ~3205 ms

Search all news and pages on the official website of Cranbrook Academy of Art and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsmagazine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_cranbrookar_search.search",
  "inputs": {
    "search": "newsmagazine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cranbrookart.edu.


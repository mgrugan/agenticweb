# Decorah Community School District

The official website of Decorah Community School District (Decorah, IA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://decorah.k12.ia.us
- **API:** https://decorah.k12.ia.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Decorah Community School District

`education.usk12_decorah_k12_ia_news.search` · `GET /posts` · passed 3/3 live tests, ~3787 ms

Latest news, announcements and notices published on the official website of Decorah Community School District (Decorah, IA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_decorah_k12_ia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Decorah Community School District

`education.usk12_decorah_k12_ia_pages.search` · `GET /pages` · passed 3/3 live tests, ~2225 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Decorah Community School District (Decorah, IA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_decorah_k12_ia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Decorah Community School District

`education.usk12_decorah_k12_ia_search.search` · `GET /search` · passed 3/3 live tests, ~2481 ms

Search all news and pages on the official website of Decorah Community School District (Decorah, IA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"touch"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_decorah_k12_ia_search.search",
  "inputs": {
    "search": "touch",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://decorah.k12.ia.us.


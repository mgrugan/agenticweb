# Aguila Elementary District (4249)

The official website of Aguila Elementary District (4249) (Aguila, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.aguilaschool.org
- **API:** https://www.aguilaschool.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Aguila Elementary District (4249)

`education.usk12_aguilaschool_news.search` · `GET /posts` · passed 3/3 live tests, ~8693 ms

Latest news, announcements and notices published on the official website of Aguila Elementary District (4249) (Aguila, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_aguilaschool_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Aguila Elementary District (4249)

`education.usk12_aguilaschool_pages.search` · `GET /pages` · passed 3/3 live tests, ~4586 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Aguila Elementary District (4249) (Aguila, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_aguilaschool_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Aguila Elementary District (4249)

`education.usk12_aguilaschool_search.search` · `GET /search` · passed 3/3 live tests, ~4620 ms

Search all news and pages on the official website of Aguila Elementary District (4249) (Aguila, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_aguilaschool_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aguilaschool.org.


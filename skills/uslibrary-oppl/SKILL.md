# Oak Park Public Library, Oak Park, Illinois

The official website of Oak Park Public Library, Oak Park, Illinois: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.oppl.org
- **API:** https://www.oppl.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oak Park Public Library, Oak Park, Illinois

`education.uslibrary_oppl_news.search` · `GET /posts` · passed 3/3 live tests, ~1857 ms

Latest news, announcements and notices published on the official website of Oak Park Public Library, Oak Park, Illinois, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_oppl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oak Park Public Library, Oak Park, Illi…

`education.uslibrary_oppl_pages.search` · `GET /pages` · passed 3/3 live tests, ~884 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oak Park Public Library, Oak Park, Illinois.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_oppl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oak Park Public Library, Oak Par…

`education.uslibrary_oppl_search.search` · `GET /search` · passed 3/3 live tests, ~669 ms

Search all news and pages on the official website of Oak Park Public Library, Oak Park, Illinois and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"committee"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_oppl_search.search",
  "inputs": {
    "search": "committee",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.oppl.org.


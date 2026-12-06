# Arizona State University at the Polytechnic campus

The official website of Arizona State University at the Polytechnic campus: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://poly.engineering.asu.edu
- **API:** https://poly.engineering.asu.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arizona State University at the Polytechni…

`business.usorg_poly_engineeri_news.search` · `GET /posts` · passed 3/3 live tests, ~1511 ms

Latest news, announcements and notices published on the official website of Arizona State University at the Polytechnic campus, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_poly_engineeri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arizona State University at the Polytec…

`business.usorg_poly_engineeri_pages.search` · `GET /pages` · passed 3/3 live tests, ~792 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arizona State University at the Polytechnic campus.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_poly_engineeri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arizona State University at the …

`business.usorg_poly_engineeri_search.search` · `GET /search` · passed 3/3 live tests, ~446 ms

Search all news and pages on the official website of Arizona State University at the Polytechnic campus and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"solutions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_poly_engineeri_search.search",
  "inputs": {
    "search": "solutions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://poly.engineering.asu.edu.


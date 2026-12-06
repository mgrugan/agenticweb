# AST SpaceMobile

The official website of AST SpaceMobile: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://ast-science.com
- **API:** https://ast-science.com/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AST SpaceMobile

`business.uscompany_ast_scienc_news.search` · `GET /posts` · passed 3/3 live tests, ~2469 ms

Latest news, announcements and notices published on the official website of AST SpaceMobile, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_ast_scienc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AST SpaceMobile

`business.uscompany_ast_scienc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1464 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AST SpaceMobile.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_ast_scienc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AST SpaceMobile

`business.uscompany_ast_scienc_search.search` · `GET /search` · passed 3/3 live tests, ~1322 ms

Search all news and pages on the official website of AST SpaceMobile and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"astspacemobile"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_ast_scienc_search.search",
  "inputs": {
    "search": "astspacemobile",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ast-science.com.
Publishes llms.txt.


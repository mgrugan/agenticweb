# Boyce Thompson Arboretum

The official website of Boyce Thompson Arboretum: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://btarboretum.org
- **API:** https://btarboretum.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boyce Thompson Arboretum

`business.usorg_btarboretum_news.search` · `GET /posts` · passed 3/3 live tests, ~1301 ms

Latest news, announcements and notices published on the official website of Boyce Thompson Arboretum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_btarboretum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boyce Thompson Arboretum

`business.usorg_btarboretum_pages.search` · `GET /pages` · passed 3/3 live tests, ~1754 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boyce Thompson Arboretum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_btarboretum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boyce Thompson Arboretum

`business.usorg_btarboretum_search.search` · `GET /search` · passed 3/3 live tests, ~390 ms

Search all news and pages on the official website of Boyce Thompson Arboretum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"arboretum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_btarboretum_search.search",
  "inputs": {
    "search": "arboretum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://btarboretum.org.


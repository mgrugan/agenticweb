# Heritage Museums and Gardens

The official website of Heritage Museums and Gardens: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://heritagemuseumsandgardens.org
- **API:** https://heritagemuseumsandgardens.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Heritage Museums and Gardens

`business.usorg_heritagemuseum_news.search` · `GET /posts` · passed 3/3 live tests, ~1806 ms

Latest news, announcements and notices published on the official website of Heritage Museums and Gardens, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_heritagemuseum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Heritage Museums and Gardens

`business.usorg_heritagemuseum_pages.search` · `GET /pages` · passed 3/3 live tests, ~749 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Heritage Museums and Gardens.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_heritagemuseum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Heritage Museums and Gardens

`business.usorg_heritagemuseum_search.search` · `GET /search` · passed 3/3 live tests, ~979 ms

Search all news and pages on the official website of Heritage Museums and Gardens and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"barbey"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_heritagemuseum_search.search",
  "inputs": {
    "search": "barbey",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://heritagemuseumsandgardens.org.
Publishes llms.txt.


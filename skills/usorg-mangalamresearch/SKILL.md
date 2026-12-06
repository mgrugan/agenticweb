# Mangalam Research Center for Buddhist Languages

The official website of Mangalam Research Center for Buddhist Languages: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://mangalamresearch.org
- **API:** https://mangalamresearch.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mangalam Research Center for Buddhist Lang…

`business.usorg_mangalamresear_news.search` · `GET /posts` · passed 3/3 live tests, ~237 ms

Latest news, announcements and notices published on the official website of Mangalam Research Center for Buddhist Languages, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mangalamresear_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mangalam Research Center for Buddhist L…

`business.usorg_mangalamresear_pages.search` · `GET /pages` · passed 3/3 live tests, ~402 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mangalam Research Center for Buddhist Languages.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mangalamresear_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mangalam Research Center for Bud…

`business.usorg_mangalamresear_search.search` · `GET /search` · passed 3/3 live tests, ~441 ms

Search all news and pages on the official website of Mangalam Research Center for Buddhist Languages and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"traditional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_mangalamresear_search.search",
  "inputs": {
    "search": "traditional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mangalamresearch.org.


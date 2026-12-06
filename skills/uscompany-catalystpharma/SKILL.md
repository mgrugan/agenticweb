# Catalyst Pharmaceuticals

The official website of Catalyst Pharmaceuticals: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.catalystpharma.com
- **API:** https://www.catalystpharma.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catalyst Pharmaceuticals

`business.uscompany_catalystph_news.search` · `GET /posts` · passed 3/3 live tests, ~376 ms

Latest news, announcements and notices published on the official website of Catalyst Pharmaceuticals, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_catalystph_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catalyst Pharmaceuticals

`business.uscompany_catalystph_pages.search` · `GET /pages` · passed 3/3 live tests, ~2081 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catalyst Pharmaceuticals.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_catalystph_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catalyst Pharmaceuticals

`business.uscompany_catalystph_search.search` · `GET /search` · passed 3/3 live tests, ~4436 ms

Search all news and pages on the official website of Catalyst Pharmaceuticals and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"continued"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_catalystph_search.search",
  "inputs": {
    "search": "continued",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.catalystpharma.com.
Publishes llms.txt.


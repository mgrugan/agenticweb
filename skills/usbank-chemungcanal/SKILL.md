# Chemung Canal Trust Company, National Association

The official website of Chemung Canal Trust Company, National Association (Elmira, NY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.chemungcanal.com
- **API:** https://www.chemungcanal.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Chemung Canal Trust Company, National Asso…

`finance.usbank_chemungcanal_news.search` · `GET /posts` · passed 3/3 live tests, ~2359 ms

Latest news, announcements and notices published on the official website of Chemung Canal Trust Company, National Association (Elmira, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_chemungcanal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Chemung Canal Trust Company, National A…

`finance.usbank_chemungcanal_pages.search` · `GET /pages` · passed 3/3 live tests, ~2945 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Chemung Canal Trust Company, National Association (Elmira, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_chemungcanal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Chemung Canal Trust Company, Nat…

`finance.usbank_chemungcanal_search.search` · `GET /search` · passed 3/3 live tests, ~3035 ms

Search all news and pages on the official website of Chemung Canal Trust Company, National Association (Elmira, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"borrowing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_chemungcanal_search.search",
  "inputs": {
    "search": "borrowing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chemungcanal.com.
Publishes llms.txt.


# Central Virginia Battlefields Trust

The official website of Central Virginia Battlefields Trust (Fredericksbrg, VA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://cvbt.org
- **API:** https://cvbt.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Virginia Battlefields Trust

`places.usmuseum_cvbt_news.search` · `GET /posts` · passed 3/3 live tests, ~3013 ms

Latest news, announcements and notices published on the official website of Central Virginia Battlefields Trust (Fredericksbrg, VA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cvbt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central Virginia Battlefields Trust

`places.usmuseum_cvbt_pages.search` · `GET /pages` · passed 3/3 live tests, ~3364 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central Virginia Battlefields Trust (Fredericksbrg, VA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cvbt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Virginia Battlefields Trust

`places.usmuseum_cvbt_search.search` · `GET /search` · passed 3/3 live tests, ~2234 ms

Search all news and pages on the official website of Central Virginia Battlefields Trust (Fredericksbrg, VA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"battlefields"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cvbt_search.search",
  "inputs": {
    "search": "battlefields",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cvbt.org.
Publishes llms.txt.


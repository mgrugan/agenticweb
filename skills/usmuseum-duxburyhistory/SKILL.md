# Duxbury Rural And Historical Society

The official website of Duxbury Rural And Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://duxburyhistory.org
- **API:** https://duxburyhistory.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Duxbury Rural And Historical Society

`places.usmuseum_duxburyhist_news.search` · `GET /posts` · passed 3/3 live tests, ~1305 ms

Latest news, announcements and notices published on the official website of Duxbury Rural And Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_duxburyhist_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Duxbury Rural And Historical Society

`places.usmuseum_duxburyhist_pages.search` · `GET /pages` · passed 3/3 live tests, ~1759 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Duxbury Rural And Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_duxburyhist_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Duxbury Rural And Historical Soc…

`places.usmuseum_duxburyhist_search.search` · `GET /search` · passed 3/3 live tests, ~2543 ms

Search all news and pages on the official website of Duxbury Rural And Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_duxburyhist_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://duxburyhistory.org.


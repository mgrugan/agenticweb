# Rancho Santa Margarita

The official website of Rancho Santa Margarita: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://historicsantamargaritaranch.com
- **API:** https://historicsantamargaritaranch.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rancho Santa Margarita

`government.uscity_historicsanta_news.search` · `GET /posts` · passed 3/3 live tests, ~1668 ms

Latest news, announcements and notices published on the official website of Rancho Santa Margarita, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_historicsanta_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rancho Santa Margarita

`government.uscity_historicsanta_pages.search` · `GET /pages` · passed 3/3 live tests, ~3994 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rancho Santa Margarita.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_historicsanta_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rancho Santa Margarita

`government.uscity_historicsanta_search.search` · `GET /search` · passed 3/3 live tests, ~2617 ms

Search all news and pages on the official website of Rancho Santa Margarita and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stunning"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_historicsanta_search.search",
  "inputs": {
    "search": "stunning",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://historicsantamargaritaranch.com.


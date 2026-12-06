# Belmont Land Trust

The official website of Belmont Land Trust (Belmont, MA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://belmontlandtrust.org
- **API:** https://belmontlandtrust.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Belmont Land Trust

`places.usmuseum_belmontland_news.search` · `GET /posts` · passed 3/3 live tests, ~1403 ms

Latest news, announcements and notices published on the official website of Belmont Land Trust (Belmont, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_belmontland_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Belmont Land Trust

`places.usmuseum_belmontland_pages.search` · `GET /pages` · passed 3/3 live tests, ~2815 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Belmont Land Trust (Belmont, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_belmontland_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Belmont Land Trust

`places.usmuseum_belmontland_search.search` · `GET /search` · passed 3/3 live tests, ~5267 ms

Search all news and pages on the official website of Belmont Land Trust (Belmont, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wellington"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_belmontland_search.search",
  "inputs": {
    "search": "wellington",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://belmontlandtrust.org.


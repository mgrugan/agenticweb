# Dusable Museum Of African American History

The official website of Dusable Museum Of African American History: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://dusablemuseum.org
- **API:** https://dusablemuseum.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dusable Museum Of African American History

`places.usmuseum_dusablemuse_news.search` · `GET /posts` · passed 3/3 live tests, ~3803 ms

Latest news, announcements and notices published on the official website of Dusable Museum Of African American History, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dusablemuse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dusable Museum Of African American History

`places.usmuseum_dusablemuse_pages.search` · `GET /pages` · passed 3/3 live tests, ~1455 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dusable Museum Of African American History.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dusablemuse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dusable Museum Of African Americ…

`places.usmuseum_dusablemuse_search.search` · `GET /search` · passed 3/3 live tests, ~2399 ms

Search all news and pages on the official website of Dusable Museum Of African American History and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"black"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_dusablemuse_search.search",
  "inputs": {
    "search": "black",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dusablemuseum.org.


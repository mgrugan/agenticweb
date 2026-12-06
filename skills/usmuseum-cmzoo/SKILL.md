# Cheyenne Mountain Zoo

The official website of Cheyenne Mountain Zoo: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.cmzoo.org
- **API:** https://www.cmzoo.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cheyenne Mountain Zoo

`places.usmuseum_cmzoo_news.search` · `GET /posts` · passed 3/3 live tests, ~3904 ms

Latest news, announcements and notices published on the official website of Cheyenne Mountain Zoo, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmzoo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cheyenne Mountain Zoo

`places.usmuseum_cmzoo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2635 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cheyenne Mountain Zoo.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmzoo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cheyenne Mountain Zoo

`places.usmuseum_cmzoo_search.search` · `GET /search` · passed 3/3 live tests, ~1699 ms

Search all news and pages on the official website of Cheyenne Mountain Zoo and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cheyenne"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cmzoo_search.search",
  "inputs": {
    "search": "cheyenne",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cmzoo.org.


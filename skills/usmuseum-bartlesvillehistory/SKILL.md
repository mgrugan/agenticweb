# Bartlesville Area History Museum

The official website of Bartlesville Area History Museum (Bartlesville, OK): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.bartlesvillehistory.com
- **API:** https://www.bartlesvillehistory.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bartlesville Area History Museum

`places.usmuseum_bartlesvill_news.search` · `GET /posts` · passed 3/3 live tests, ~3321 ms

Latest news, announcements and notices published on the official website of Bartlesville Area History Museum (Bartlesville, OK), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bartlesvill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bartlesville Area History Museum

`places.usmuseum_bartlesvill_pages.search` · `GET /pages` · passed 3/3 live tests, ~8282 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bartlesville Area History Museum (Bartlesville, OK).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bartlesvill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bartlesville Area History Museum

`places.usmuseum_bartlesvill_search.search` · `GET /search` · passed 3/3 live tests, ~5397 ms

Search all news and pages on the official website of Bartlesville Area History Museum (Bartlesville, OK) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_bartlesvill_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bartlesvillehistory.com.


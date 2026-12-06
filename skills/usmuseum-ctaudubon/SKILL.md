# Birdcraft Museum At Fairfield

The official website of Birdcraft Museum At Fairfield (Fairfield, CT): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://ctaudubon.org
- **API:** https://ctaudubon.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Birdcraft Museum At Fairfield

`places.usmuseum_ctaudubon_news.search` · `GET /posts` · passed 3/3 live tests, ~1242 ms

Latest news, announcements and notices published on the official website of Birdcraft Museum At Fairfield (Fairfield, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ctaudubon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Birdcraft Museum At Fairfield

`places.usmuseum_ctaudubon_pages.search` · `GET /pages` · passed 3/3 live tests, ~1177 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Birdcraft Museum At Fairfield (Fairfield, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ctaudubon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Birdcraft Museum At Fairfield

`places.usmuseum_ctaudubon_search.search` · `GET /search` · passed 3/3 live tests, ~3137 ms

Search all news and pages on the official website of Birdcraft Museum At Fairfield (Fairfield, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"dickcissel"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_ctaudubon_search.search",
  "inputs": {
    "search": "dickcissel",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ctaudubon.org.


# Greater Cleveland Sports Hall Of Fame

The official website of Greater Cleveland Sports Hall Of Fame (Cleveland, OH): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.clevelandsportshall.com
- **API:** https://www.clevelandsportshall.com/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Greater Cleveland Sports Hall Of Fame

`places.usmuseum_clevelandsp_news.search` · `GET /posts` · passed 3/3 live tests, ~3793 ms

Latest news, announcements and notices published on the official website of Greater Cleveland Sports Hall Of Fame (Cleveland, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clevelandsp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Greater Cleveland Sports Hall Of Fame

`places.usmuseum_clevelandsp_pages.search` · `GET /pages` · passed 3/3 live tests, ~5817 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Greater Cleveland Sports Hall Of Fame (Cleveland, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clevelandsp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Greater Cleveland Sports Hall Of…

`places.usmuseum_clevelandsp_search.search` · `GET /search` · passed 3/3 live tests, ~816 ms

Search all news and pages on the official website of Greater Cleveland Sports Hall Of Fame (Cleveland, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"csonka"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_clevelandsp_search.search",
  "inputs": {
    "search": "csonka",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clevelandsportshall.com.


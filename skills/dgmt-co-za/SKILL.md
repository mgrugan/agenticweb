# DGMT

The DG Murray Trust

- **Category:** web
- **Website:** https://dgmt.co.za
- **API:** https://dgmt.co.za/wp-json
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all posts

`web.dgmt_za_posts.search` · `GET /wp/v2/posts` · passed 3/3 live tests, ~2686 ms

Retrieve a paginated collection of published posts for agent consumption

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |
| `search` | no | string |  |
| `slug` | no | string |  |
| `orderby` | no | string (date, modified, title, slug, id, …) |  |
| `order` | no | string (asc, desc) |  |
| `_fields` | no | string |  |

Example:

```json
{
  "action": "web.dgmt_za_posts.search",
  "inputs": {
    "per_page": 10
  }
}
```

### List all pages

`web.dgmt_za_pages.search` · `GET /wp/v2/pages` · passed 3/3 live tests, ~4470 ms

Retrieve a paginated collection of published pages for agent consumption

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |
| `search` | no | string |  |
| `slug` | no | string |  |
| `orderby` | no | string (date, modified, title, slug, id, …) |  |
| `order` | no | string (asc, desc) |  |
| `_fields` | no | string |  |

Example:

```json
{
  "action": "web.dgmt_za_pages.search",
  "inputs": {
    "per_page": 10
  }
}
```

### Search site content

`web.dgmt_za_search.search` · `GET /wp/v2/search` · passed 3/3 live tests, ~1706 ms

Search across posts and pages using keywords

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `subtype` | no | string (post, page) |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |

Example:

```json
{
  "action": "web.dgmt_za_search.search",
  "inputs": {
    "search": "music",
    "per_page": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://dgmt.co.za.
Forms found: 12 (9 search).
Publishes llms.txt.

## Not used

- `/wp/v2/posts/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/wp/v2/pages/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)


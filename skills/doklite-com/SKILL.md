# DokLite Solar Piling Light

The Original Solar Piling Cap

- **Category:** web
- **Website:** https://doklite.com
- **API:** https://doklite.com/wp-json
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all posts

`web.doklite_posts.search` · `GET /wp/v2/posts` · passed 3/3 live tests, ~1307 ms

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
  "action": "web.doklite_posts.search",
  "inputs": {
    "per_page": 10
  }
}
```

### List all pages

`web.doklite_pages.search` · `GET /wp/v2/pages` · passed 3/3 live tests, ~1479 ms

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
  "action": "web.doklite_pages.search",
  "inputs": {
    "per_page": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://doklite.com.
Publishes llms.txt.

## Not used

- `/wp/v2/posts/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/wp/v2/pages/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/wp/v2/search`: failed live test: empty list


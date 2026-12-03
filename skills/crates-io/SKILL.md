# crates.io

__Experimental API documentation for the [crates.io](https://crates.io/) package registry.__ This document describes the API used by the crates.io website, cargo client, and other third-party tools to interact with the crates.io registry. Before using this API, please read the [crates.io data access

- **Category:** web
- **Website:** https://crates.io
- **API:** https://crates.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all categories

`web.crates_categories.list` · `GET /api/v1/categories` · passed 3/3 live tests, ~1076 ms

List all categories.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `5` |
| `seek` | no | string |  |

Example:

```json
{
  "action": "web.crates_categories.list",
  "inputs": {
    "per_page": 5
  }
}
```

### List all available category slugs

`web.crates_categories2.list` · `GET /api/v1/category_slugs` · passed 3/3 live tests, ~1119 ms

List all available category slugs.

Example:

```json
{
  "action": "web.crates_categories2.list",
  "inputs": {}
}
```

### Returns a list of crates

`web.crates_crates.search` · `GET /api/v1/crates` · passed 3/3 live tests, ~903 ms

Called in a variety of scenarios in the front end, including: - Alphabetical listing of crates - List of crates under a specific owner - Listing a user's followed crates When sorting by relevance, only the first 1000 results can be accessed, even though `meta.total` may report a higher number of matching crates.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `q` | no | string |  |
| `include_yanked` | no | string |  |
| `category` | no | string |  |
| `all_keywords` | no | string |  |
| `keyword` | no | string |  |
| `letter` | no | string |  |
| `user_id` | no | integer |  |
| `team_id` | no | integer |  |
| `following` | no | string |  |
| `ids[]` | no | array |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `5` |
| `seek` | no | string |  |

Example:

```json
{
  "action": "web.crates_crates.search",
  "inputs": {
    "per_page": 5
  }
}
```

### List all keywords

`web.crates_keywords.list` · `GET /api/v1/keywords` · passed 3/3 live tests, ~736 ms

List all keywords.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `5` |
| `seek` | no | string |  |

Example:

```json
{
  "action": "web.crates_keywords.list",
  "inputs": {
    "per_page": 5
  }
}
```

### Get crates.io metadata

`web.crates_other.get` · `GET /api/v1/site_metadata` · passed 3/3 live tests, ~398 ms

Returns the current deployed commit SHA1 (or `unknown`), and whether the system is in read-only mode.

Example:

```json
{
  "action": "web.crates_other.get",
  "inputs": {}
}
```

### Get front page data

`web.crates_other2.get` · `GET /api/v1/summary` · passed 3/3 live tests, ~445 ms

This endpoint returns a summary of the most important data for the front page of crates.io.

Example:

```json
{
  "action": "web.crates_other2.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://crates.io.
OpenSearch: https://crates.io/opensearch.xml

## Not used

- `/api/v1/categories/{category}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/crate_owner_invitations`: requires authentication
- `/api/v1/me/tokens/{id}`: requires authentication
- `/api/v1/trusted_publishing/github_configs`: requires authentication
- `/api/v1/trusted_publishing/gitlab_configs`: requires authentication
- `/api/v1/users/{id}/stats`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/users/{user}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/crates/new`: failed live test: HTTP 404


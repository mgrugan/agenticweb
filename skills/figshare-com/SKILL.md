# Figshare

Figshare apiv2. Using Swagger 2.0

- **Category:** data
- **Website:** https://figshare.com
- **API:** https://api.figshare.com/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Public Categories

`data.figshare_other.list` · `GET /categories` · passed 3/3 live tests, ~271 ms

Returns a list of public categories

Example:

```json
{
  "action": "data.figshare_other.list",
  "inputs": {}
}
```

### Public Licenses

`data.figshare_other2.list` · `GET /licenses` · passed 3/3 live tests, ~76 ms

Returns a list of public licenses

Example:

```json
{
  "action": "data.figshare_other2.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://figshare.com.
Forms found: 2 (2 search).

## Not used

- `/account`: requires authentication
- `/account/articles`: requires authentication
- `/account/articles/export`: requires authentication
- `/account/articles/{article_id}`: requires authentication
- `/account/articles/{article_id}/authors`: requires authentication
- `/account/articles/{article_id}/categories`: requires authentication
- `/account/articles/{article_id}/confidentiality`: requires authentication
- `/account/articles/{article_id}/embargo`: requires authentication
- `/account/articles/{article_id}/files`: requires authentication
- `/account/articles/{article_id}/files/{file_id}`: requires authentication
- `/account/articles/{article_id}/private_links`: requires authentication
- `/account/authors/{author_id}`: requires authentication
- `/account/categories`: requires authentication
- `/account/collections`: requires authentication
- `/account/collections/{collection_id}`: requires authentication
- …and 35 more


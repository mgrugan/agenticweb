# MotaWord

Use MotaWord API to post and track your translation projects.

- **Category:** text
- **Website:** https://motaword.com
- **API:** https://api.motaword.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of supported file formats

`text.motaword_static.list` · `GET /formats` · passed 3/3 live tests, ~721 ms

Get a list of supported formats for documents, style guides and extensions.

Example:

```json
{
  "action": "text.motaword_static.list",
  "inputs": {}
}
```

### List of supported languages

`text.motaword_static2.list` · `GET /languages` · passed 3/3 live tests, ~58 ms

Get a list of supported languages

Example:

```json
{
  "action": "text.motaword_static2.list",
  "inputs": {}
}
```

## Site map

Crawled 0 page(s) on https://motaword.com.

## Not used

- `/async/download`: requires authentication
- `/blogs`: requires authentication
- `/commissions`: requires authentication
- `/continuous_projects`: requires authentication
- `/continuous_projects/{id}`: requires authentication
- `/continuous_projects/{id}/analytics-token`: requires authentication
- `/continuous_projects/{id}/subscription`: requires authentication
- `/continuous_projects/{projectId}/documents`: requires authentication
- `/continuous_projects/{projectId}/documents/{documentId}`: requires authentication
- `/continuous_projects/{projectId}/documents/{documentId}/progress`: requires authentication
- `/continuous_projects/{projectId}/documents/{documentId}/strings`: requires authentication
- `/continuous_projects/{projectId}/invoices`: requires authentication
- `/continuous_projects/{projectId}/progress`: requires authentication
- `/continuous_projects/{projectId}/strings`: requires authentication
- `/continuous_projects/{projectId}/strings/cached`: requires authentication
- …and 35 more


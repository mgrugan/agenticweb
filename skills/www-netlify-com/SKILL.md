# Netlify's API documentation

Netlify is a hosting service for the programmable web. It understands your documents and provides an API to handle atomic deploys of websites, manage form submissions, inject JavaScript snippets, and much more. This is a REST-style API that uses JSON for serialization and OAuth 2 for authentication.

- **Category:** web
- **Website:** https://www.netlify.com
- **API:** https://api.netlify.com/api/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List AI Gateway providers and models

`web.www_netlify_aigateway.list` · `GET /ai-gateway/providers` · passed 3/3 live tests, ~38 ms

Example:

```json
{
  "action": "web.www_netlify_aigateway.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.netlify.com.
Forms found: 2 (0 search).
Publishes llms.txt.

## Not used

- `/sites`: requires authentication
- `/sites/{site_id}`: requires authentication
- `/sites/{site_id}/ssl`: requires authentication
- `/sites/{site_id}/ssl/certificates`: requires authentication
- `/accounts/{account_id}/env`: requires authentication
- `/api/v1/sites/{site_id}/env`: requires authentication
- `/accounts/{account_id}/env/{key}`: requires authentication
- `/sites/{site_id}/functions`: requires authentication
- `/sites/{site_id}/forms`: requires authentication
- `/sites/{site_id}/submissions`: requires authentication
- `/sites/{site_id}/files`: requires authentication
- `/sites/{site_id}/assets`: requires authentication
- `/sites/{site_id}/assets/{asset_id}`: requires authentication
- `/sites/{site_id}/assets/{asset_id}/public_signature`: requires authentication
- `/sites/{site_id}/files/{file_path}`: requires authentication
- …and 35 more


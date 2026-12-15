# Railway Public

Railway's public API is GraphQL, served at a single endpoint. This document describes that endpoint and the OAuth 2.0 / OIDC endpoints used to authenticate to it. The GraphQL schema itself is available by introspection; see https://docs.railway.com/integrations/api and https://railway.com/auth.md.

- **Category:** web
- **Website:** https://railway.com
- **API:** https://backboard.railway.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### OpenID Connect discovery document

`web.railway_openid_configuration.get` · `GET /oauth/.well-known/openid-configuration` · passed 3/3 live tests, ~111 ms

RFC 8414 authorization-server metadata: every OAuth endpoint, the JWKS URI, and the authoritative `scopes_supported` list.

Example:

```json
{
  "action": "web.railway_openid_configuration.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://railway.com.
Publishes llms.txt.

## Not used

- `/oauth/auth`: requires credential parameter client_id
- `/oauth/me`: requires authentication


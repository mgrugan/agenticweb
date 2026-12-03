# StackExchange

Stack Exchange is a network of 130+ Q&A communities including Stack Overflow.

- **Category:** productivity
- **Website:** https://stackexchange.com
- **API:** https://api.stackexchange.com/2.0
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns the various error codes that can be produced by the API

`productivity.stackexchange_errors.list` · `GET /errors` · passed 3/3 live tests, ~57 ms

Returns the various error codes that can be produced by the API. This method is provided for discovery, documentation, and testing purposes, it is not expected many applications will consume it during normal operation. For testing purposes, look into the /errors/{id} method which simulates errors given a code. This method returns a list of errors.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `5` |
| `page` | no | integer |  |
| `filter` | no | string |  |
| `callback` | no | string |  |

Example:

```json
{
  "action": "productivity.stackexchange_errors.list",
  "inputs": {
    "pagesize": 5
  }
}
```

### Creates a new filter given a list of includes, excludes, a base filter, and w…

`productivity.stackexchange_create.get` · `GET /filters/create` · passed 3/3 live tests, ~62 ms

Creates a new filter given a list of includes, excludes, a base filter, and whether or not this filter should be "unsafe". Filter "safety" is defined as follows. Any string returned as a result of an API call with a safe filter will be inline-able into HTML without script-injection concerns. That is to say, no additional sanitizing (encoding, HTML tag stripping, etc.) will be necessary on returned

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | no | string |  |
| `exclude` | no | string |  |
| `include` | no | string |  |
| `unsafe` | no | boolean |  |

Example:

```json
{
  "action": "productivity.stackexchange_create.get",
  "inputs": {}
}
```

### Returns all sites in the network

`productivity.stackexchange_sites.list` · `GET /sites` · passed 3/3 live tests, ~72 ms

Returns all sites in the network. This method allows for discovery of new sites, and changes to existing ones. Be aware that unlike normal API methods, this method should be fetched very infrequently, it is very unusual for these values to change more than once on any given day. It is suggested that you cache its return for at least one day, unless your app encounters evidence that it has changed 

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `5` |
| `page` | no | integer |  |
| `filter` | no | string |  |
| `callback` | no | string |  |

Example:

```json
{
  "action": "productivity.stackexchange_sites.list",
  "inputs": {
    "pagesize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://stackexchange.com.
Forms found: 3 (2 search).
OpenSearch: https://stackexchange.com/opensearch.xml, https://meta.stackexchange.com/opensearch.xml

## Not used

- `/access-tokens/{accessTokens}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/access-tokens/{accessTokens}/invalidate`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/answers`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/answers/{ids}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/answers/{ids}/comments`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/apps/{accessTokens}/de-authenticate`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges/name`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges/recipients`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges/tags`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges/{ids}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/badges/{ids}/recipients`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/comments`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/comments/{ids}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/errors/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- …and 35 more


# Have I Been Pwned API v3

Version 3 of the Have I Been Pwned API. Authenticated APIs for breaches by account, pastes, domain search, domain verification, stealer logs, and subscription status require both the hibp-api-key and user-agent headers. Availability varies by subscription tier and is noted per operation. The Pwned P

- **Category:** web
- **Website:** https://haveibeenpwned.com
- **API:** https://haveibeenpwned.com/api/v3
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the most recently added breach

`web.haveibeenpwned_breach_catalogue.get` · `GET /latestbreach` · passed 3/3 live tests, ~746 ms

Returns the most recently added breach based on AddedDate. This endpoint is unauthenticated. A user-agent header is recommended.

Example:

```json
{
  "action": "web.haveibeenpwned_breach_catalogue.get",
  "inputs": {}
}
```

### Get all data classes in the system

`web.haveibeenpwned_breach_catalogue.list` · `GET /dataclasses` · passed 3/3 live tests, ~87 ms

Returns the alphabetically ordered list of data classes seen across breaches in the system. This endpoint is unauthenticated. A user-agent header is recommended.

Example:

```json
{
  "action": "web.haveibeenpwned_breach_catalogue.list",
  "inputs": {}
}
```

### Get all data classes with descriptions

`web.haveibeenpwned_breach_catalogue2.list` · `GET /dataclasses/descriptions` · passed 3/3 live tests, ~450 ms

Returns the alphabetically ordered list of data classes seen across breaches in the system, including a description of each class. Use /dataclasses for the legacy names-only response. This endpoint is unauthenticated. A user-agent header is recommended.

Example:

```json
{
  "action": "web.haveibeenpwned_breach_catalogue2.list",
  "inputs": {}
}
```

### Get a single breach by name

`web.haveibeenpwned_breach_catalogue2.get` · `GET /breach/{name}` · passed 3/3 live tests, ~477 ms

Returns the full breach model for a single breach identified by its stable Name value. This endpoint is unauthenticated. A user-agent header is recommended.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Adobe"` |

Example:

```json
{
  "action": "web.haveibeenpwned_breach_catalogue2.get",
  "inputs": {
    "name": "Adobe"
  }
}
```

## Site map

Crawled 3 page(s) on https://haveibeenpwned.com.
Forms found: 2 (0 search).

## Not used

- `/breachedaccount/{account}`: requires authentication
- `/breachedaccount/range/{prefix}`: requires authentication
- `/breacheddomain/{domain}`: requires authentication
- `/subscribeddomains`: requires authentication
- `/stealerlogsbyemail/{email}`: requires authentication
- `/stealerlogsbywebsitedomain/{domain}`: requires authentication
- `/stealerlogsbyemaildomain/{domain}`: requires authentication
- `/pasteaccount/{account}`: requires authentication
- `/subscription/status`: requires authentication
- `/breaches`: failed live test: response exceeds 1000000 bytes
- `/range/{prefix}`: failed live test: HTTP 404


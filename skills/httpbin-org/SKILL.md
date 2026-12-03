# httpbin.org

A simple HTTP Request & Response Service. Run locally: $ docker run -p 80:80 kennethreitz/httpbin

- **Category:** developer
- **Website:** https://kennethreitz.org
- **API:** https://httpbin.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns anything passed in request data

`developer.httpbin_anything.get` · `GET /anything` · passed 3/3 live tests, ~818 ms

Returns anything passed in request data.

Example:

```json
{
  "action": "developer.httpbin_anything.get",
  "inputs": {}
}
```

### Returns a 304 if an If-Modified-Since header or If-None-Match is present. Ret…

`developer.httpbin_response_inspection.get` · `GET /cache` · passed 3/3 live tests, ~35 ms

Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.

Example:

```json
{
  "action": "developer.httpbin_response_inspection.get",
  "inputs": {}
}
```

### Returns cookie data

`developer.httpbin_cookies.list` · `GET /cookies` · passed 3/3 live tests, ~1129 ms

Returns cookie data.

Example:

```json
{
  "action": "developer.httpbin_cookies.list",
  "inputs": {}
}
```

### Deletes cookie(s) as provided by the query string and redirects to cookie list

`developer.httpbin_cookies.get` · `GET /cookies/delete` · passed 3/3 live tests, ~409 ms

Deletes cookie(s) as provided by the query string and redirects to cookie list.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `freeform` | no | string |  |

Example:

```json
{
  "action": "developer.httpbin_cookies.get",
  "inputs": {}
}
```

### Sets cookie(s) as provided by the query string and redirects to cookie list

`developer.httpbin_cookies2.get` · `GET /cookies/set` · passed 3/3 live tests, ~735 ms

Sets cookie(s) as provided by the query string and redirects to cookie list.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `freeform` | no | string |  |

Example:

```json
{
  "action": "developer.httpbin_cookies2.get",
  "inputs": {}
}
```

### Returns Deflate-encoded data

`developer.httpbin_response_formats.get` · `GET /deflate` · passed 3/3 live tests, ~37 ms

Returns Deflate-encoded data.

Example:

```json
{
  "action": "developer.httpbin_response_formats.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://kennethreitz.org.

## Not used

- `/anything/{anything}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/basic-auth/{user}/{passwd}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/cache/{value}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/cookies/set/{name}/{value}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/delay/{delay}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/deny`: disallowed by robots.txt
- `/digest-auth/{qop}/{user}/{passwd}`: needs too many specific identifiers
- `/digest-auth/{qop}/{user}/{passwd}/{algorithm}`: needs too many specific identifiers
- `/digest-auth/{qop}/{user}/{passwd}/{algorithm}/{stale_after}`: needs too many specific identifiers
- `/etag/{etag}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/hidden-basic-auth/{user}/{passwd}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/range/{numbytes}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/redirect-to`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/status/{codes}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/bearer`: failed live test: HTTP 401
- …and 1 more


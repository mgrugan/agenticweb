# Mailcheck.ai Email Domain Check

Check whether an email address or domain is disposable, has working mail servers and is a public mailbox provider, to clean contact lists.

- **Category:** data
- **Website:** https://www.mailcheck.ai/
- **API:** https://api.mailcheck.ai
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Check an email domain

`data.mailcheck_ai_email.get` · `GET /domain/{domain}` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"mailinator.com"` |

Example:

```json
{
  "action": "data.mailcheck_ai_email.get",
  "inputs": {
    "domain": "mailinator.com"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mailcheck.ai.

## Not used

- `/email/{email}`: failed live test: HTTP 429


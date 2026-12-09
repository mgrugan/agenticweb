# Rapid Email Verifier

Free open-source email checker: validates the format, whether the domain exists and accepts mail, and flags disposable or role-based (info@, sales@) addresses.

- **Category:** tools
- **Website:** https://rapid-email-verifier.fly.dev/
- **API:** https://rapid-email-verifier.fly.dev
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Validate an email address and get a quality score

`tools.rapid_email_verifier_email.get` · `GET /api/validate` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `email` | yes | string | `"test@example.com"` |

Example:

```json
{
  "action": "tools.rapid_email_verifier_email.get",
  "inputs": {
    "email": "test@example.com"
  }
}
```

## Site map

Crawled 1 page(s) on https://rapid-email-verifier.fly.dev.


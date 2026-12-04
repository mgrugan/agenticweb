# captcha.cc Human Verification

Human verification CAPTCHA with visual and selective-listening audio challenges.

Hosted MCP server `https://captcha.cc/mcp`, listed in the official MCP registry as `cc.captcha/captchacc`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Make Siteverify Request** (`tools.captchacc_make_siteverify_request.get`): Return a server-side fetch example for redeeming a captcha.cc proof token exactly once.

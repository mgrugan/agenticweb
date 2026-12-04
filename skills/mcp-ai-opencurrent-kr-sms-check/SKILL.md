# Korea SMS Length & Ad Rules Check

Korean SMS/LMS byte count and ad-message display rules ((광고), opt-out, night-time) check.

Hosted MCP server `https://opencurrent.ai/mcp/kr-sms`, listed in the official MCP registry as `ai.opencurrent/kr-sms-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Korean SMS/LMS byte count** (`tools.kr_sms_check_kr_sms_length.get`): Count message bytes as Korean carriers do (Korean/CJK 2 bytes, ASCII 1) and tell whether it fits SMS (90 bytes) or LMS (2,000 bytes). Flags emoji and other characters that may break in SMS.
- **Check a Korean advertising text message** (`tools.kr_sms_check_kr_ad_sms_check.get`): Check a Korean marketing text message against the display rules of the Network Act Art. 50 and Enforcement Decree Annex 6, and the night-time (21:00-08:00 KST) separate-consent rule when send_at is given. Returns each check with the legal basis.

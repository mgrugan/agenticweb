# Scamdar

Free scam checker for Egypt and the Gulf: messages, links, numbers, job offers. Arabic and English.

Hosted MCP server `https://scamdar.app/mcp`, listed in the official MCP registry as `app.scamdar/scamdar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a suspicious message** (`tools.scamdar_check_message.get`): General scanner for a suspicious SMS, WhatsApp/Telegram message or email text: fake bank alerts, parcel/customs fees, fake prizes, OTP theft, brand lookalike links and other scam signals common in Egypt and the Gulf. Returns a 0-100 risk score, the signals found and live intel for the first link in the text. Arabic and English. Use it when no narrower tool fits: a job/visa/travel offer goes to check_job_offer, a "money received / sent by mistake" message goes to check_money_transfer_message, and a bare link with no message goes to check_link.
- **Get current scam alerts** (`tools.scamdar_get_scam_alerts.get`): List the scams currently tracked by Scamdar's radar (mainly Egypt and the Gulf), newest first, with how they work and their red flags. Use it for "what scams are going around"; it does not check a specific message.
- **What to do after a scam** (`tools.scamdar_get_help_after_scam.get`): Step-by-step emergency actions after someone was already scammed, plus official reporting contacts for their country. Scenarios: card_bank (entered card/bank login), crypto_wallet, otp_whatsapp (shared a code / account stolen), remote_app (installed a remote-control app), transfer_giftcard (sent money or gift cards).

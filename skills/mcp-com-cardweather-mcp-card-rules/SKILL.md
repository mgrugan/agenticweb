# Zveno card rules

Checked rules, fees, rewards and country availability for crypto debit cards, with sources.

Hosted MCP server `https://mcp.cardweather.com`, listed in the official MCP registry as `com.cardweather.mcp/card-rules`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered cards** (`finance.card_rules_list_cards.get`): Call first when the user asks which crypto cards exist or are covered. Cards in the record, with counts of verified, reported, unknown, conflicting and stale rules.
- **Recent rule changes** (`finance.card_rules_get_recent_changes.get`): Call when the user asks what changed recently on crypto cards. Dated changes to card rules, newest first, optionally for one card or since a date.
- **Changes since your last visit** (`finance.card_rules_get_changes_since.get`): Call to follow card rule changes over time. Rule changes recorded after a cursor, oldest first, each with the rule rows it ended and started. Omit cursor the first time; keep next_cursor and pass it next time to get only what is new. A recheck that confirms the same value never appears here.
- **Card promotions** (`finance.card_rules_get_promotions.get`): Call when the user asks about a crypto card's current offers or bonuses. Issuer promotions active on a date, with dates, caps, eligibility and terms link. include_ended also returns ended ones, which helps spot old offer pages still online.

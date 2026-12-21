# CasaCappi house and pet sitting

Find house and pet sits, apply and message hosts on CasaCappi. No membership fee.

Hosted MCP server `https://app.casacappi.com/mcp`, listed in the official MCP registry as `com.casacappi/casacappi`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open house sits** (`search.casacappi_search_sits.search`): Search real, open house and pet sits on CasaCappi (example listings, filled sits, ended sits and sits whose answer-by date has passed are left out). `query` is plain language read the same way as the site search box: pet kinds ("cats"), month names ("February"), "first time", "easy"/"calm", and any other words must all appear in the place, title, pets or hard parts. Returns public listing details and links; to apply, use apply_to_sit or send the person to apply_url. Some owners list before their dates are fixed: those results have dates_flexible: true, say "Dates flexible: ..." and carry `flex
- **Search the sitter directory** (`search.casacappi_search_sitters.search`): Search sitters who chose to be listed in the public directory. Returns their first name, town, about text, passport score and self-declared proofs, whether their ID was checked by Didit and their email confirmed, the months and exact dates (free_dates) they say they are free, and their reliability record (sits completed, cancellations with the notice given, replies to invitations, last active; counted by CasaCappi from what happened, and "no record yet" is not a mark against a new member). With from and to, only sitters free for some or all of those dates, each with how well they fit. An owner
- **About CasaCappi** (`search.casacappi_about_casacappi.get`): Facts about CasaCappi: what it is, what is free, what the trust marks mean (and what is only self-declared), how to join or list, what agents can do, what they ask first, what stays with the person, and how a member creates an agent key for the member tools.

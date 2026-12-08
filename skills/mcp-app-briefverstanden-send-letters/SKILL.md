# Brief verstanden: Send Letters

Have your letter written in the chat and send it as a real letter by post.

Hosted MCP server `https://briefverstanden.app/mcp`, listed in the official MCP registry as `app.briefverstanden/send-letters`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get postage prices** (`tools.send_letters_get_postage_prices.get`): Use when the person asks what a letter costs or which shipping options exist. Returns prices for letter, registered mail, registered mail with signature, colour, large envelope, double-sided printing and send date, plus the usual delivery time, for Germany or a given country. Read-only.
- **List letter types** (`tools.send_letters_list_letter_types.get`): Use when the person asks which kinds of letters or designs are available. Lists letter types (e.g. cancellation, objection, payment reminder, extension request), the details each one needs, letters that cannot be sent this way, and the available designs. Read-only. Answers are in German.
- **Find German authority address** (`tools.send_letters_find_german_authority_addres.search`): Use when the person needs the address of the responsible public office in Germany for a matter such as registering an address, registering a business or child benefit. Returns the office and its address for a German postal code, from the German administration portal or a list we maintain. Call without service to get the list of matters. Information without guarantee. Read-only.

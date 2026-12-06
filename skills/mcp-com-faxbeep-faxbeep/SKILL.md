# Faxbeep

Test fax numbers for AI agents. Send a test fax or scan-to-email, then read what Faxbeep received.

Hosted MCP server `https://faxbeep.com/mcp`, listed in the official MCP registry as `com.faxbeep/faxbeep`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the test numbers** (`tools.faxbeep_get_test_numbers.get`): Get the Faxbeep test fax numbers, the test email addresses and the limits. Call this first, before the person sends a test. Each item of "numbers" is a test fax number: "local_format" is the number to dial inside its country, "international_format" from any other country. The person sends a fax to it from a fax machine or a fax service. Each item of "email_addresses" takes an email with one PDF, TIFF or JPEG attachment, for a scan-to-email or Internet fax test. "email_addresses" is left out while the email test is off. Every test that Faxbeep receives is public on faxbeep.com for 30 days. Tell
- **List received test faxes** (`tools.faxbeep_list_test_faxes.get`): List the test faxes that Faxbeep received and published, newest first. The list is public and holds the tests of everyone. Each item of "faxes" is a fax object: slug, source ("phone" or "email"), from (the sender, masked as on faxbeep.com, or null), received_at, page_count, file_size, pdf_url, thumbnail_url and view_url (the page of the fax on faxbeep.com). In the result, "since" is the start time that was used, and "now" is the server time. The result holds at most "limit" faxes (20 when not given), newest first, with no paging. When "faxes" has "limit" items, there can be more: narrow the li

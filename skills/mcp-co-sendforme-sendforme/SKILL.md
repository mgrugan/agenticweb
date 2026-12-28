# SendForMe

Your agent mails real letters: First-Class, Certified or international, printed and tracked.

Hosted MCP server `https://sendforme.co/mcp`, listed in the official MCP registry as `co.sendforme/sendforme`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List letters** (`tools.sendforme_list_letters.get`): Recent letters on the account (newest first), with status and price. Use for "did my letter to X arrive?" or to find a letter_id.
- **How to write a kind of letter** (`tools.sendforme_letter_guide.get`): Before writing a formal letter: what to ask the user, the structure, wording that matters, deadlines and laws, which mail class, mistakes to avoid, and where it usually goes. Kinds include: security-deposit-demand, demand-letter, credit-report-dispute, debt-validation, cease-communication-debt-collector, billing-error-dispute, cancel-membership, notice-to-vacate, repair-request-landlord, medical-records-request, insurance-appeal, itemized-medical-bill-request, foia-request, letter-to-elected-official, irs-response, cease-and-desist, data-deletion-request, complaint-letter, warranty-claim, invo

# Accountant · entering Argentina

Memos for foreign companies entering Argentina: entity, taxes, repatriation, reporting. Read-only.

Hosted MCP server `https://accountant.com.ar/mcp`, listed in the official MCP registry as `ar.com.accountant/argentina-accounting`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Argentina country desk memos** (`tools.argentina_accounting_argentina_accounting_topics.get`): Index of the memos of accountant.com.ar for foreign companies entering Argentina: identifier, name, what each one covers and its address. The full text of a memo is requested with argentina_accounting_topic.
- **Read an Argentina country desk memo** (`tools.argentina_accounting_argentina_accounting_topic.get`): One memo of accountant.com.ar from top to bottom: subject, short answer, what the law says, what it means in practice, what head office must decide, questions, a glossary of Argentine terms and the official sources with their links. Rates, amounts and deadlines are not included: read them in those sources.

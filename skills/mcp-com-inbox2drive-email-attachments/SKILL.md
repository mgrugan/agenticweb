# Email attachment helper

IMAP settings, Gmail/Outlook attachment searches, odd file formats and guides. No mailbox access.

Hosted MCP server `https://inbox2drive.com/mcp/server.php`, listed in the official MCP registry as `com.inbox2drive/email-attachments`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Build an attachment search for Gmail or Outlook** (`tools.email_attachments_attachment_search_query.search`): Builds a search string that finds emails with attachments in Gmail or in Outlook. It only builds the text: it does not read any mailbox. For Gmail it also returns a link that opens the search.
- **Find a guide about email attachments** (`tools.email_attachments_find_guide.search`): Searches the public guides on inbox2drive.com about saving, finding and filing email attachments and e-invoices (Gmail, Outlook, IMAP, Google Drive, OneDrive, Dropbox, e-invoicing rules by country). Returns titles, summaries and links. The guides are published by Inbox2Drive, a company that sells software for this task.

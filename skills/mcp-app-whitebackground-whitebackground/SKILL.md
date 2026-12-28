# WhiteBackground

Create white background images and open an on-device photo editor from an MCP client.

Hosted MCP server `https://whitebackground.app/mcp`, listed in the official MCP registry as `app.whitebackground/whitebackground`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open a local product photo editor** (`tools.whitebackground_open_photo_editor.get`): Prepare a local browser editor for white backgrounds, transparent cutouts, existing PNG composition, square padding, Shopify sizing or enlargement. The user chooses and downloads their photo in the editor. This call does not process chat attachments.

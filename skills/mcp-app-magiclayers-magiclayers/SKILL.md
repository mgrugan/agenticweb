# MagicLayers

Convert PNG, JPEG, and WebP images into editable layered Photoshop PSDs.

Hosted MCP server `https://magiclayers.app/mcp`, listed in the official MCP registry as `app.magiclayers/magiclayers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **doctor** (`tools.magiclayers_doctor.get`): Read the current MagicLayers quote configuration and payment availability.
- **prepare_conversion** (`tools.magiclayers_prepare_conversion.get`): Reserve a private task reference before submitting an image. Keep task_ref for follow-up tools and retries. Treat it as a password and never show it in the chat. This creates no task or payment.

# MercLight

Will MercLight work on your Mercedes, which adapter to buy, the app links and help.

Hosted MCP server `https://merclight.app/mcp`, listed in the official MCP registry as `app.merclight/merclight`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Will MercLight work on my car?** (`tools.merclight_merclight_compatibility.get`): Which Mercedes-Benz models and headlights MercLight is confirmed on, which should work, which are a work in progress, and which are not supported. Optionally pass the model and the headlight type to ask about.
- **Which adapter do I need?** (`tools.merclight_merclight_adapters.get`): The Bluetooth LE OBD-II adapters MercLight is tested with, fastest first, and where to buy them.
- **Get the app** (`tools.merclight_merclight_get_app.get`): Links to install the MercLight app on iPhone or Android.
- **Help and support** (`tools.merclight_merclight_help.get`): Where to find answers and support for MercLight: the FAQ, the support page, and the privacy policy.

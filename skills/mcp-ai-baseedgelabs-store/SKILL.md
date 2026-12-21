# BaseEdge Labs Store

BaseEdge Labs products on sale: plans, prices, free trials, checkout links and policies.

Hosted MCP server `https://baseedgelabs.ai/store/mcp`, listed in the official MCP registry as `ai.baseedgelabs/store`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`shopping.store_list_products.get`): Lists every BaseEdge Labs product on sale now: its product_id, name, kind (strategy or extension), description, page, and each plan with its label, price, billing line, free-trial days and checkout_url, plus any plans shown but not sold now, current promotions and terms links. Also returns the risk disclosure to show with any price. Takes no inputs. Read-only.
- **Get policies** (`shopping.store_get_policies.get`): Returns links to the terms, refund policy, privacy policy (and its section on AI apps), risk disclosures, the countries served and support, plus the full risk disclosure and CFTC Rule 4.41 statement as text. Takes no inputs. Read-only.

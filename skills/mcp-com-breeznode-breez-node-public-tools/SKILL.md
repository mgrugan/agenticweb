# Breez Node VLESS & Pay-As-You-Go VPN Utility Tools

VLESS-REALITY inspector, Sing-box/Clash converter, deep-link checkout & pay-as-you-go VPN tools.

Hosted MCP server `https://breeznode.com/mcp`, listed in the official MCP registry as `com.breeznode/breez-node-public-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **estimate_travel_vpn_gb** (`tools.breez_node_public_to_estimate_travel_vpn_gb.get`): Calculate estimated per-trip and annual VPN traffic consumption (in GB) from travel frequency and daily usage habits (browsing, video calls, HD streaming), and suggest a matching never-expiring Breez Node data pack size. Use compare_vpn_payg_cost for subscription price comparisons and start_breez_trial_or_checkout for live trial or checkout links.
- **compare_vpn_payg_cost** (`tools.breez_node_public_to_compare_vpn_payg_cost.get`): Compare 1-year and 3-year total spending of a recurring monthly VPN subscription (including year-1 promo vs renewal rate hikes) against one-time never-expiring Breez Node pay-as-you-go data packs for a known monthly GB volume. Use estimate_travel_vpn_gb to estimate GB from trip habits, or start_breez_trial_or_checkout for live onboarding links.
- **list_breez_data_packs** (`tools.breez_node_public_to_list_breez_data_packs.get`): List current public Breez Node never-expiring VLESS-REALITY pay-as-you-go VPN data packs (USDT-TRC20), free 1 GB / 24h trial info, supported clients, and browser-local free tools.
- **start_breez_trial_or_checkout** (`tools.breez_node_public_to_start_breez_trial_or_checkou.get`): Generate live, ready-to-open onboarding deep links for the free 1 GB / 24h Breez Node trial (@UseBreezBot & web) and direct USDT-TRC20 checkout after validating regional availability (excluding CN, IR, and OFAC-embargoed jurisdictions), selecting the optimal never-expiring pack, and attaching tailored VLESS-REALITY client import instructions (Happ, V2Box, v2rayTun, Shadowrocket, v2rayNG, Sing-box, Hiddify, Clash Meta).

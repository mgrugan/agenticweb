# Yappy

Yappy for macOS (yappy.biz): release, pricing, features, requirements, Mac compatibility.

Hosted MCP server `https://yappy.biz/mcp`, listed in the official MCP registry as `biz.yappy/yappy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the latest Yappy release** (`tools.yappy_get_latest_release.get`): Get the current Yappy release of the Yappy macOS app: version number, publication date, release notes, and a download URL. Reads the same signed appcast the app updater reads, so the answer is never a stale hand-edited number. Use this whenever a user asks what the newest version is or where to download Yappy.
- **List Yappy releases** (`tools.yappy_list_releases.get`): List Yappy release history for macOS, newest first, with the version, publication date, and what changed in each. Use this to answer questions about what shipped recently or when a particular fix landed.
- **Get Yappy pricing** (`tools.yappy_get_pricing_plans.get`): Get what the Yappy app costs: the free Mac app, the per-backend cost of the language model that cleans up dictation, and the terms of the public API. Call this before telling a user about price — most of the product is free and several backend options cost nothing at all.
- **Get the Yappy FAQ** (`tools.yappy_get_frequently_asked.get`): Get the Yappy FAQ as question and answer pairs, covering privacy, requirements, cost, permissions, offline use, and how Yappy differs from other macOS dictation tools. Useful when you want a short authoritative answer rather than a documentation page.
- **Get Yappy system requirements** (`tools.yappy_get_system_requirements.get`): Get what a Mac needs before Yappy will run on it: the minimum macOS version, the required CPU architecture, install size, and every macOS permission Yappy asks for with what each unlocks and what breaks if it is denied.
- **List Yappy features** (`tools.yappy_list_product_features.get`): List what the Yappy app can do, as structured objects rather than marketing bullets: an id, a name, a description, whether the feature runs entirely on the user's Mac, whether it needs the network, and which macOS permission it requires. Use this to build an accurate comparison against another dictation tool.

# ElfHosted

Hosted AIOStreams, Immich, OpenClaw, Hermes and more open-source apps: prices, trial. No account.

Hosted MCP server `https://mcp.elfhosted.com/mcp`, listed in the official MCP registry as `com.elfhosted/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How the trial works** (`tools.public_how_the_trial_works.get`): How ElfHosted's $1 trial works: how long it runs, what you get, which products are not on trial, what happens when it ends, and how to cancel. Read from the trial page of the docs, with its link.
- **Save me money** (`tools.public_save_me_money.get`): Ways to pay less for an ElfHosted app: prepaying 3, 6 or 12 months, and paying with ElfBuckz bought with Bitcoin, which stacks with prepaying. Give a product (a name, search words or a store product id) to get its live monthly price and what each term costs; without one, it explains the savings with a worked example.
- **Browse apps** (`tools.public_browse_apps.get`): Search ElfHosted's catalogue of apps and bundles by name or by what you want done, such as "photos" or "password manager". Returns each match's name, a short description, its live price and its store link. With no search words, AIOStreams, Immich, OpenClaw and Hermes come first.
- **Search the docs** (`tools.public_search_docs.search`): Search ElfHosted's public documentation. Returns the best matching pages and sections, each with its title, link and a short snippet. get_doc reads a whole page.
- **Platform status** (`tools.public_platform_status.get`): Whether ElfHosted's public services are up right now, from the status page, naming any that are down.
- **Connect my account** (`tools.public_connect_my_account.get`): How an ElfHosted customer connects their agent to their own private MCP server, which sees their apps and can ask for changes, with the steps for claude.ai, ChatGPT, Claude Code and Cursor. Read from the docs, with the link.

# Almirall MCP

Official Almirall company, product and brand info: Almax, Hidroxil, Calmatel, Cicopoli and more.

Hosted MCP server `https://mcp.almirall.com/mcp`, listed in the official MCP registry as `com.almirall/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Tools** (`shopping.mcp_search_tools.search`): Find available Almirall MCP tools by name, purpose, or input. Supply a non-empty query describing the tool or task, for example {"query":"search indexed content"}. Returns matching tool definitions. Use the MCP tools/list method to discover the complete catalog.
- **Search Content** (`shopping.mcp_search_content.search`): Primary tool for answering natural-language questions over indexed website and landing-page content. Use this whenever the user asks what a brand, product, or site says about ingredients, plant extracts, composition, contraindications, usage, benefits, claims, FAQs, or evidence. This includes questions that only mention a brand or product name, for example 'What ingredients or plant extracts does Physio Relax mention?'. Call this tool directly with the question even if domain or sourceId are unknown; those fields are optional narrowing filters, not required inputs. If you need to discover or d
- **Get Source Map** (`shopping.mcp_get_source_map.get`): Build a navigable map of an indexed source or domain with pages, documents, headings, and chunk ranges.
- **List Pages** (`shopping.mcp_list_pages.get`): List indexed pages available within a sourceId or domain. Each page has a url and may have documentIds; reuse a returned url or an entry from documentIds unchanged with get_page. This lists pages, not chunk uids.

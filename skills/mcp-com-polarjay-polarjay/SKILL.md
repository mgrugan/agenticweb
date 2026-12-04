# PolarJay

AI visibility (GEO) tool made in Spain: PolarJay facts, prices, FAQ and guides.

Hosted MCP server `https://polarjay.com/api/mcp`, listed in the official MCP registry as `com.polarjay/polarjay`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Facts about the brand** (`tools.polarjay_get_facts.get`): Use this first to describe PolarJay: what it is, who runs it, how to contact it, the languages of the website, the verifiable facts and policies it publishes (each with the page that says it) and what this website does not publish.
- **Search the website** (`tools.polarjay_search_site.search`): Search everything PolarJay publishes: pages, products, services and questions. Returns the best matches with a URL and the Markdown twin of the page.
- **Pages of the website** (`tools.polarjay_list_pages.get`): The index of every indexable page of PolarJay with its URL, title, description and Markdown twin. Optionally filtered by words in the title or description, or by language.
- **Frequently asked questions** (`tools.polarjay_list_faq.get`): The questions and answers published on the PolarJay website. Optionally filtered by words in the question or the answer.
- **How to contact** (`tools.polarjay_get_contact.get`): How to reach PolarJay: the email, phone and contact page the website publishes.

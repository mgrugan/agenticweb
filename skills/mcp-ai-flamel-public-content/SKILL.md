# Flamel Public Content

Read-only MCP server for Flamel.ai's public content: company overview, blog, case studies, FAQs.

Hosted MCP server `https://www.flamel.ai/mcp`, listed in the official MCP registry as `ai.flamel/public-content`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get company overview** (`tools.public_content_get_company_overview.get`): Get a structured overview of Flamel: what the product does, who it is for, the solution areas, key links, and how to contact sales or start a trial. Start here if you know nothing about Flamel.
- **Search Flamel content** (`tools.public_content_search_flamel_content.search`): Full-text search across Flamel's published blog posts, case studies, and FAQ entries. Use this first when you do not already know which page answers the question.
- **List blog posts** (`tools.public_content_list_blog_posts.get`): List published Flamel blog posts, newest first. Optionally filter by category. Returns titles, URLs, summaries, and publish dates, not full bodies.
- **List blog categories** (`tools.public_content_list_blog_categories.get`): List the blog categories available for filtering `list_blog_posts`.
- **List case studies** (`tools.public_content_list_case_studies.get`): List published Flamel customer case studies with their headline results.
- **List FAQs** (`tools.public_content_list_faqs.get`): List published Flamel FAQ entries: platform capabilities, pricing model, onboarding, integrations, and security. Good for direct factual questions about the product.

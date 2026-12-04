# postalref

USPS package barcodes, service type codes and mailing terms, each cited to its USPS source.

Hosted MCP server `https://postalref.com/mcp`, listed in the official MCP registry as `com.postalref/postalref`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search codes and terms** (`tools.postalref_search.search`): Search the codes, terms, banner texts, specs and documents postalref models, by one index: names and codes whose key is the query's first, then those that start with it, then those with words that start with its words, then codes whose row has its words. A term hit carries its kind (mail-class, extra-service, service, program, system, file, identifier, document, facility, container, role or term) and its tier (core, or reference: only in Publication 32, the glossary of July 2013, with that date). A query of 20 or more digits, or an Intelligent Mail barcode's 65 bars as A, D, F and T, comes bac
- **Search the documents** (`tools.postalref_grep.get`): Search the text of every document postalref holds, or of one, for the pages that say the words, best first: those that say them as a phrase, then by how often the page says each word for its length, a word few pages say counting most, and how often it says two of them side by side or close together, a table of contents last. A court's filing or a Justice Department release about a fraud case comes after USPS's own pages when one of those says every word, as Publication 52 and a release about a bulk mail fraud both say bulk mail permit; a case's name finds its records first. A document gives at

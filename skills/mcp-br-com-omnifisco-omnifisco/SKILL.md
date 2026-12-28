# Omnifisco

Brazilian tax codes (NCM, CEST, cClassTrib), tax reform rules and official acts. Read only.

Hosted MCP server `https://omnifisco.com.br/mcp`, listed in the official MCP registry as `br.com.omnifisco/omnifisco`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **O que há na base** (`tools.omnifisco_list_coverage.get`): Diz o que a base do Omnifisco tem e até que dia: as fontes de atos oficiais e a data da última carga de cada tabela fiscal. Use antes de afirmar que algo não foi publicado ou não existe.
- **Protocolos de ICMS** (`tools.omnifisco_list_icms_protocols.get`): Lista os acordos entre estados (protocolos ICMS) que obrigam o vendedor de outro estado a recolher a substituição tributária, por estado ou por palavras. Com number, traz também os produtos do protocolo.
- **Leis e regulamentos** (`tools.omnifisco_list_laws.get`): Lista as leis, os regulamentos e as resoluções que a base tem na íntegra, de reforma tributária, Simples Nacional, IPI, ISS e ICMS de alguns estados. Use para achar o slug que get_law pede, ou para saber se a lei de um estado ou de uma cidade está na base.
- **Produtos no PIS e na COFINS** (`tools.omnifisco_list_pis_cofins_products.get`): Diz se um produto ou uma operação tem tratamento próprio no PIS e na COFINS: monofásico, substituição tributária, alíquota zero, isenção, sem incidência ou suspensão, com o CST e a alíquota. Procure pelo NCM e também pelo nome do produto, porque muitas linhas da Receita não trazem NCM.

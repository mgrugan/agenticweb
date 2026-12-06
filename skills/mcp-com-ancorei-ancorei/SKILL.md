# Ancorei: guia de marinas do Brasil

Marinas, iates clubes e garagens náuticas do Brasil: busque por cidade, serviços e contato.

Hosted MCP server `https://mcp.ancorei.com/mcp`, listed in the official MCP registry as `com.ancorei/ancorei`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar marinas** (`tools.ancorei_buscar_marinas.get`): Busca marinas, iates clubes e garagens náuticas do litoral brasileiro por cidade, UF, serviço, texto livre, se aceitam barco visitante e se têm WhatsApp. Devolve nome, tipo, cidade/UF, telefone, link de WhatsApp e a página da marina na Ancorei.
- **Cidades com marinas** (`tools.ancorei_listar_cidades.get`): Lista as cidades com marinas na Ancorei, quantas há em cada uma e o link da página da cidade. Pode filtrar por UF.
- **Passeios de barco** (`tools.ancorei_passeios_de_barco.get`): Passeios de barco com reserva online (escuna, lancha, catamarã, veleiro) nas cidades do litoral brasileiro listadas na Ancorei: título, duração, nota, link para reservar e o guia da cidade. Use para 'passeio de barco em Paraty', 'o que fazer de barco em Búzios' etc.
- **Sobre a Ancorei** (`tools.ancorei_sobre_ancorei.get`): Explica o que é a Ancorei (frase de identidade) e traz os totais do guia: marinas, cidades, estados, contatos.

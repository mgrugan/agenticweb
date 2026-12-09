# Escudo Compara: VPN, password managers and antivirus (Brazil and Latin America)

VPNs, password managers and antivirus compared in Portuguese and Spanish, BRL/USD prices.

Hosted MCP server `https://escudocompara.com/mcp`, listed in the official MCP registry as `com.escudocompara/escudo-compara`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar VPN, gerenciador de senhas ou antivírus** (`tools.escudo_compara_buscar_produtos.get`): Busca produtos de segurança digital por categoria (vpn, senhas, antivirus), texto livre, uso (streaming, familia, gratis, privacidade, iniciantes, torrent, viagem, celular, preco, empresas, codigo_aberto, pc_lento, completo, mac), só grátis e preço mensal máximo. Devolve preço mensal de referência, plano grátis, garantia e link 'comprar' do site oficial.
- **Melhores para um uso** (`tools.escudo_compara_melhores_para.get`): Lista os produtos de uma categoria indicados para um uso (ex.: VPN para streaming, gerenciador de senhas para família, antivírus grátis), do menor para o maior preço mensal.
- **Promoções e cupons em vigor** (`tools.escudo_compara_promocoes_em_vigor.get`): Lista as promoções e cupons que estão valendo hoje, cada uma com fim, cupom, preço (quando há), data da conferência e link. Use quando o usuário perguntar por desconto, cupom ou oferta atual.
- **Categorias e usos** (`tools.escudo_compara_categorias.get`): Lista as categorias, os ids dos produtos de cada uma, os usos aceitos e a data da última conferência de preços.

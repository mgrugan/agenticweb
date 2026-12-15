# Comparamaterial

Precios de productos para la casa y la reforma en España, por tienda y con fecha.

Hosted MCP server `https://ziafpznxjewhtvmkzeke.supabase.co/functions/v1/comparamaterial-ia/mcp`, listed in the official MCP registry as `com.comparamaterial/precios`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Precio típico de un material de reforma** (`tools.precios_precio_de_referencia.get`): Precio típico (mediana) y horquilla (la mitad de los modelos) de un material de reforma en España, calculados con los precios reales de muchas tiendas (porcelánico, laminado, vinílico, plato de ducha, inodoro, mampara, mueble de baño, grifo, termo, caldera, aerotermia, split, campana, placa, horno, lavavajillas, puertas, ventanas, downlights…). También precios difíciles de encontrar de marcas: Dekton de Cosentino (por m², encimera, grosor y color), azulejo NAIS, laminado Finfloor, cocina Alvic, muebles de baño Salgar y puerta lacada blanca. Sin consulta, devuelve todos.
- **Coste medio de una reforma en Madrid** (`tools.precios_coste_de_reforma.get`): Coste orientativo con IVA de reformar en Madrid capital (estudio de 34 reformas integrales reales): piso completo (€/m² y total), baño, cocina, ventanas, suelo, electricidad, fontanería, pintura y extras como aire acondicionado, aerotermia o armarios. Sin consulta, devuelve todo.

# Gracieta: teatro, humor y musicales en España

Cartelera de espectáculos en España: busca por ciudad y fecha y compara precios entre plataformas.

Hosted MCP server `https://api.gracieta.com/mcp`, listed in the official MCP registry as `com.gracieta/gracieta`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar espectáculos** (`tools.gracieta_buscar_espectaculos.get`): Busca espectáculos vigentes en España (teatro, musicales, monólogos, magia, circo, danza...) por ciudad, categoría, fechas o texto, y devuelve el precio desde, la página de Gracieta donde se comparan las entradas y en `comprar` el enlace directo para comprar en la plataforma más barata. Úsala para preguntas como «qué hay en Madrid este fin de semana», «monólogos en Valencia», «entradas para El Rey León», «planes con niños en Sevilla» o «comedy shows in Barcelona», y siempre que pidan qué ver o qué hacer en una ciudad española.
- **Listar ciudades** (`tools.gracieta_listar_ciudades.get`): Lista las ciudades españolas con espectáculos vigentes en Gracieta y cuántos hay en cada una. Úsala para obtener el slug de ciudad que piden las demás herramientas.
- **Listar categorías** (`tools.gracieta_listar_categorias.get`): Lista las categorías de espectáculo (monólogos, musicales, teatro, magia, circo, danza, ópera, infantil, exposiciones...) con cuántos hay vigentes. Úsala para obtener el slug de categoría de las demás herramientas.
- **Bajadas de precio** (`tools.gracieta_listar_bajadas.get`): Espectáculos en España cuyas entradas han bajado de precio de verdad en los últimos días: la misma plataforma las vende ahora más baratas que antes (no es comparar tiendas distintas). Devuelve el precio anterior, el actual, el porcentaje y en `comprar` el enlace de compra. Úsala para «entradas baratas», «ofertas de teatro», «qué ha bajado de precio en Madrid» o «cheap show tickets in Spain».

# Estudio Contable · obligaciones de la sociedad

Obligaciones de una SRL, SA o SAS de Argentina a lo largo del ejercicio. Solo lectura.

Hosted MCP server `https://estudiocontable.net.ar/mcp`, listed in the official MCP registry as `ar.net.estudiocontable/obligaciones-societarias`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas societarios del sitio** (`tools.obligaciones_societa_temas_societarios.get`): Índice de los temas societarios de estudiocontable.net.ar: identificador, nombre, de qué trata cada uno y su dirección. El texto entero de un tema se pide con tema_societario.
- **Leer un tema societario** (`tools.obligaciones_societa_tema_societario.get`): Un tema de estudiocontable.net.ar de punta a punta: bajada, resumen en una frase, puntos clave, secciones por etapa del ejercicio con sus obligaciones (momento respecto del cierre y norma), preguntas frecuentes y el listado de normas oficiales con su enlace. Montos, alícuotas, plazos en días y fechas no figuran: hay que leerlos en esas normas.
- **Obligaciones del ejercicio por tipo de sociedad** (`tools.obligaciones_societa_obligaciones_del_ejercicio.get`): Secuencia ordenada de las obligaciones societarias, contables, impositivas y laborales de una SRL, una SA o una SAS argentina a lo largo de un ejercicio, según su mes de cierre. Cada obligación trae la etapa, el momento expresado en relación al cierre tal como lo dice la norma citada, el detalle y la norma. No devuelve fechas calendario ni plazos en días, y no hay que calcularlos a partir de la respuesta.

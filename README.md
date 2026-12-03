# Cotizador por medidas

Página de una sola pantalla para talleres que cobran por metro cuadrado (cortinas roller, toldos). El cliente carga ancho, alto y material, ve un rango de precio y manda el pedido armado por WhatsApp.

- `plantilla/`: la base. Un cliente nuevo = copiar esta carpeta y cambiar solo `config.js`.
- `roller/` y `toldos/`: demos con precios de ejemplo (no son reales).

Los precios salen de un CSV (`precios.csv` o el enlace CSV de una planilla de Google publicada) con las columnas `tipo,nombre,precio,minimo_m2,color,detalle`. Tipos: `material`, `adicional`, `instalacion`, `zona`, `rango`.

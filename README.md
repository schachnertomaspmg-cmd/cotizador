# Cotizador por medidas

Página de una sola pantalla para talleres que cobran por metro cuadrado (cortinas roller, toldos). El cliente carga ancho, alto y material, ve un rango de precio y manda el pedido armado por WhatsApp.

- `plantilla/`: la base. Un cliente nuevo = copiar esta carpeta y cambiar solo `config.js`.
- `roller/` y `toldos/`: demos con precios de ejemplo (no son reales).

Los precios salen de un CSV (`precios.csv` o el enlace CSV de una planilla de Google publicada) con las columnas `tipo,nombre,precio,minimo_m2,color,detalle`. Tipos: `material`, `adicional`, `instalacion`, `zona`, `rango`.

- Demos personalizadas (color, WhatsApp, precios y zonas de ejemplo, sin logo):
  - `byg/`: Byg Cortinas Roller (Bahía Blanca)
  - `decofinal/`: DECO FINAL Cortinas Roller (Comodoro Rivadavia)
  - `rollermake/`: Roller Make (Centenario, Neuquén)
  - `futura/`: Toldos Futura (Neuquén), toldos
  - `estiloroller/`: Estilo Roller (Puerto Madryn)
- `publicar/`: las demos en un solo archivo HTML (config y precios adentro), para subir a Netlify u otro hosting.

En modo demo (`demo: true`), los botones de WhatsApp muestran una vista previa del mensaje en lugar de abrir WhatsApp.

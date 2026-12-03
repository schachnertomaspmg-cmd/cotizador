// Configuración de este cliente. Es el único archivo que cambia entre un cliente y otro.
window.COTIZADOR = {
  negocio: "Cortinas Ejemplo",          // nombre del taller
  logoTexto: "CE",                       // iniciales si no hay logo
  logoUrl: "",                           // o la ruta a su logo, ej. "logo.png"
  colorPrincipal: "#1f4e79",             // color de marca
  whatsapp: "5490000000000",             // número del taller: 549 + característica + número, sin 0 ni 15
  whatsappVisible: "",                   // como se muestra en el pie, ej. "2966 12-3456"
  ciudad: "Ciudad de ejemplo",
  producto: "Cortina roller",            // se usa en el mensaje de WhatsApp
  titulo: "Cotizá tu cortina roller en un minuto",
  bajada: "Cargá el ancho y el alto de tu ventana, elegí la tela y mirá el precio estimado. Después nos mandás el pedido armado por WhatsApp.",
  dibujo: "roller",                      // "roller" o "toldo"
  etiquetas: { ancho: "Ancho", alto: "Alto" },
  medidasIniciales: [160, 210],
  limites: { anchoMin: 30, anchoMax: 300, altoMin: 30, altoMax: 300 },
  zonaTitulo: "Medimos y colocamos en toda la ciudad",
  zonaTexto: "Visita de medición sin cargo en el centro. Para barrios alejados y localidades cercanas se suma el traslado.",
  paso3: "Coordinamos una visita para tomar la medida exacta y te pasamos el precio final antes de fabricar.",
  // Planilla de precios: el enlace CSV de la planilla de Google publicada (Archivo > Compartir > Publicar en la web > CSV).
  preciosCsv: "precios.csv",
  demo: true                             // muestra el aviso de precios de ejemplo
};

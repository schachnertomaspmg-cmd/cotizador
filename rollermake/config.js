// Configuración de este cliente. Es el único archivo que cambia entre un cliente y otro.
// Demo armada para mostrarle a Roller Make (Centenario, Neuquén). Datos de su ficha de Google Maps (29/12/2026: 4,9 con 403 reseñas, Padre Jacinto Stábile 385, Centenario; solo Instagram como web).
// Sin verificar: color (elegido por nosotros), WhatsApp (número de ejemplo: en la demo el botón muestra la vista previa), precios y zonas (de ejemplo). Sin logo.
window.COTIZADOR = {
  negocio: "Roller Make",
  logoTexto: "RM",
  logoUrl: "",
  colorPrincipal: "#2f3437",
  whatsapp: "5490000000000",
  whatsappVisible: "",
  ciudad: "Centenario, Neuquén",
  producto: "Cortina roller",
  titulo: "Cotizá tu cortina roller a medida en un minuto",
  bajada: "Fabricamos cortinas roller a medida en Centenario. Cargá el ancho y el alto de tu ventana, elegí la tela y mirá el precio estimado. Después nos mandás el pedido armado por WhatsApp.",
  dibujo: "roller",
  etiquetas: {"ancho": "Ancho", "alto": "Alto"},
  medidasIniciales: [160, 210],
  limites: {"anchoMin": 30, "anchoMax": 300, "altoMin": 30, "altoMax": 300},
  zonaTitulo: "Medimos y colocamos en Centenario y la zona",
  zonaTexto: "Coordinamos la visita de medición por WhatsApp. Para Neuquén capital y otras localidades sumamos el traslado.",
  paso3: "Vamos a medir, confirmamos la tela y te pasamos el precio final antes de fabricar.",
  preciosCsv: "precios.csv",
  demo: true,
  avisoDemo: "Demo armada para Roller Make. Los precios son de ejemplo."
};

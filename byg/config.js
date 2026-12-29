// Configuración de este cliente. Es el único archivo que cambia entre un cliente y otro.
// Demo armada para mostrarle a Byg Cortinas Roller (Bahía Blanca). Datos tomados de su ficha de Google Maps (3/12/2026).
// Sin verificar: color de marca (elegido por nosotros), WhatsApp (el número es de ejemplo) y precios (de ejemplo).
window.COTIZADOR = {
  negocio: "Byg Cortinas Roller",
  logoTexto: "BYG",
  logoUrl: "",
  colorPrincipal: "#1d5c63",             // elegido para la demo, no es el color real del taller
  whatsapp: "5490000000000",             // número de ejemplo: en la demo el botón muestra la vista previa del mensaje
  whatsappVisible: "",
  ciudad: "Bahía Blanca",
  producto: "Cortina roller",
  titulo: "Cotizá tu cortina roller a medida en un minuto",
  bajada: "Fabricamos cortinas roller a medida en Bahía Blanca. Cargá el ancho y el alto de tu ventana, elegí la tela y mirá el precio estimado. Después nos mandás el pedido armado por WhatsApp.",
  dibujo: "roller",
  etiquetas: { ancho: "Ancho", alto: "Alto" },
  medidasIniciales: [160, 210],
  limites: { anchoMin: 30, anchoMax: 300, altoMin: 30, altoMax: 300 },
  zonaTitulo: "Medimos y colocamos en Bahía Blanca",
  zonaTexto: "Atendemos con cita previa. Coordinamos la visita de medición por WhatsApp y, si estás fuera de la ciudad, sumamos el traslado.",
  paso3: "Coordinamos una visita con cita previa para tomar la medida exacta y te pasamos el precio final antes de fabricar.",
  preciosCsv: "precios.csv",
  demo: true,
  avisoDemo: "Demo armada para Byg Cortinas Roller. Los precios son de ejemplo."
};

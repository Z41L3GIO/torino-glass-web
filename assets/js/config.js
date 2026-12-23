/**
 * Torino Glass — Configuración central de datos de negocio
 * -------------------------------------------------------------------------
 * IMPORTANTE: Los teléfonos y WhatsApp abajo se conservaron del pie de
 * página actual de torinoglass.com.mx (NO de la imagen antigua TORINO.png,
 * que tenía números distintos). Actualiza este único archivo cuando se
 * confirmen los números definitivos y se propagará a todo el sitio.
 */
window.TORINO_CONFIG = {
  brandName: "Torino Glass",
  tagline: "Resistencia y grandeza adaptada a tus necesidades",
  whatsapp: {
    // Formato internacional E.164 sin '+' ni espacios para wa.me
    number: "5215616707917",
    display: "56 1670 7917",
    defaultMessage:
      "Hola Torino Glass, me gustaría solicitar una cotización de material."
  },
  phones: [
    { display: "55 5077 3105", href: "tel:+525550773105" },
    { display: "55 5378 7233", href: "tel:+525553787233" },
    { display: "55 5816 2546", href: "tel:+525558162546" }
  ],
  address: {
    street: "Calz. San Mateo 29, Col. San Juan Bosco",
    city: "Cdad. López Mateos, Atizapán de Zaragoza",
    stateZip: "Estado de México, C.P. 52946",
    full: "Calz. San Mateo 29, San Juan Bosco, Cdad. López Mateos, Atizapán de Zaragoza, Estado de México. C.P. 52946",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=19.568408936328524,-99.24192612418534",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.3754585531037!2d-99.24192612418534!3d19.568408936328524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d21d7274ffd04b%3A0xb704b8848db474a8!2sTorino%20glass!5e0!3m2!1ses-419!2smx!4v1764815225546!5m2!1ses-419!2smx"
  },
  hours: {
    timezone: "America/Mexico_City",
    schedule: [
      { label: "Lunes a Viernes", time: "9:00 AM – 5:30 PM", days: [1, 2, 3, 4, 5], openMin: 540, closeMin: 1050 },
      { label: "Sábado", time: "9:00 AM – 2:00 PM", days: [6], openMin: 540, closeMin: 840 },
      { label: "Domingo", time: "Cerrado", days: [0], openMin: null, closeMin: null }
    ]
  },
  catalogs: [
    {
      id: "polynova",
      brand: "Polynova",
      title: "Línea de Policarbonato Polynova",
      subtitle: "Especificaciones técnicas de policarbonato celular y accesorios de instalación.",
      file: "https://torinoglass.com.mx/pdfs/catalogo-polinova.pdf",
      filename: "catalogo-polinova.pdf",
      tag: "PDF TÉCNICO",
      icon: "grid"
    },
    {
      id: "bruken",
      brand: "Herrajes Brüken",
      title: "Catálogo Herrajes Brüken",
      subtitle: "Jaladeras, bisagras, conectores y sistemas para cancelería de baño y cristal templado.",
      // NOTA: Se preserva exactamente la URL enlazada en el sitio actual (verificar nombre del archivo al subir)
      file: "https://torinoglass.com.mx/pdfs/Linea_Cristal_Catalogo_2025_2026.pdf",
      filename: "Linea_Cristal_Catalogo_2025_2026.pdf",
      tag: "EDICIÓN 2025–2026",
      icon: "hardware"
    }
  ],
  copyrightYear: 2026
};

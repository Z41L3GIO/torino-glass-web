/**
 * Torino Glass — Datos estructurados de las 5 líneas de producto
 * y del simulador interactivo de acabados de cristal.
 * Todos los datos técnicos, medidas y marcas provienen directamente
 * del sitio oficial actual torinoglass.com.mx.
 */
window.TORINO_DATA = {
  brands: [
    "Vitro Arquitectónico",
    "Herrajes Brüken",
    "Polynova",
    "Galier",
    "Tecno",
    "Axcent",
    "Soudal",
    "Norton"
  ],

  lines: [
    {
      id: "vidrio",
      index: "01",
      name: "Vidrio",
      shortName: "Vidrio",
      headline: "Cristal crudo y templado para obra, fachada y cancelería.",
      summary:
        "Cortes a medida y hojas completas. Distribuidor de Vitro Arquitectónico.",
      meta: "3 MM A 12 MM · CORTE Y HOJA",
      image: "assets/images/prod-vidrio.jpg",
      imageAlt:
        "Muestras arquitectónicas de cristal claro, gris, filtrasol, azul y esmerilado con canto pulido sobre concreto",
      brands: ["Vitro Arquitectónico"],
      groups: [
        {
          title: "Vidrio Crudo (Hogar y Mayoristas)",
          items: [
            { label: "Cristal Claro", detail: "3 mm, 4 mm, 6 mm y 12 mm" },
            { label: "Cristal Color 6 mm", detail: "Gris, Filtrasol, Tintex, Azul" },
            { label: "Esmerilado 6 mm", detail: "Claro, Gris, Verde" },
            { label: "Lunas (Espejo)", detail: "Clara y Gris (3 mm – 6 mm)" },
            {
              label: "Especiales",
              detail: "Reflecta Plata y Cristal 10 mm (varios tonos)"
            }
          ]
        },
        {
          title: "Vidrio Templado",
          items: [
            {
              label: "Templado de Color",
              detail: "Gris, Filtrasol y Tintex (según disponibilidad)"
            },
            {
              label: "Templado Esmerilado",
              detail: "6 mm y 10 mm (consultar existencia)"
            },
            {
              label: "Preparaciones",
              detail: "Perforaciones y cortes para herrajes bajo pedido"
            },
            {
              label: "Usos frecuentes",
              detail: "Cancelería, puertas, divisiones, barandales y fachada"
            }
          ]
        }
      ],
      quotePrompt:
        "Hola Torino Glass, quiero cotizar Vidrio (crudo o templado). Medidas y espesor aproximados: "
    },
    {
      id: "aluminio",
      index: "02",
      name: "Aluminio",
      shortName: "Aluminio",
      headline: "Perfiles en Línea Nacional por tramo o tira completa.",
      summary:
        "Perfilería arquitectónica para ventanas, puertas, canceles de baño y mosquiteros.",
      meta: "LÍNEA NACIONAL · TRAMO / TIRA",
      image: "assets/images/prod-aluminio.jpg",
      imageAlt:
        "Perfiles extruidos de aluminio arquitectónico en acabados negro mate, bronce, natural y champán",
      brands: ["Línea Nacional"],
      groups: [
        {
          title: "Perfiles Principales",
          items: [
            { label: "Fijo y Corrediza", detail: 'Sistemas de 2" y 3"' },
            {
              label: "Puerta Pesada y Proyección",
              detail: "Perfiles estructurales para accesos y ventanales"
            },
            { label: "Línea para Baño", detail: "Cancelería y marcos para regadera" },
            {
              label: "Complementarios",
              detail: "Ángulos, tubos y perfiles para mosquiteros"
            }
          ]
        }
      ],
      quotePrompt:
        "Hola Torino Glass, quiero cotizar perfiles de Aluminio Línea Nacional (por tramo o tira). Línea y acabado: "
    },
    {
      id: "herrajes",
      index: "03",
      name: "Herrajes e Insumos",
      shortName: "Herrajes",
      headline: "Acero inoxidable, latón y zamac para instalación profesional.",
      summary:
        "Bisagras, jaladeras, sistemas corredizos y consumibles de montaje de marcas líderes.",
      meta: "INOX · LATÓN · ZAMAC",
      image: "assets/images/prod-herrajes.jpg",
      imageAlt:
        "Bisagra vidrio a vidrio, conector muro a vidrio y jaladera tubular H en acero inoxidable sobre cristal templado",
      brands: ["Brüken", "Galier", "Tecno", "Axcent", "Soudal", "Norton"],
      groups: [
        {
          title: "Para Cristal Templado",
          items: [
            {
              label: "Bisagras",
              detail: "Muro-vidrio, vidrio-vidrio e hidráulicas"
            },
            { label: "Jaladeras", detail: "Tipo H, C, pomo y toallero" },
            {
              label: "Sujeción y cierre",
              detail: "Cerraduras, conectores y kit para baño"
            }
          ]
        },
        {
          title: "Sistemas y Cancelería",
          items: [
            {
              label: "Corredizos",
              detail: "Sistema Bacalar y barras corredizas"
            },
            { label: "Seguridad", detail: "Barras de seguridad" }
          ]
        },
        {
          title: "Insumos y Consumibles",
          items: [
            {
              label: "Sellado y corte",
              detail: "Silicones (Soudal), brocas y cortadores"
            },
            {
              label: "Fijación y empaque",
              detail: "Cinta Norton, felpa, vinil y tornillería"
            }
          ]
        }
      ],
      quotePrompt:
        "Hola Torino Glass, quiero cotizar Herrajes o Insumos (ej. Brüken, Galier, Soudal, Norton). Piezas requeridas: "
    },
    {
      id: "policarbonato",
      index: "04",
      name: "Policarbonato",
      shortName: "Policarbonato",
      headline: "Rollos, láminas R-101, teja española y accesorios Polynova.",
      summary:
        "Cubiertas ligeras para terrazas, estacionamientos, domos y techumbres residenciales o comerciales.",
      meta: "DISTRIBUIDOR POLYNOVA · 6.10 M",
      image: "assets/images/prod-policarbonato.jpg",
      imageAlt:
        "Pérgola arquitectónica moderna con cubierta de lámina de policarbonato celular translúcido en terraza",
      brands: ["Polynova"],
      groups: [
        {
          title: "Celular 6 mm",
          items: [
            { label: "Anchos disponibles", detail: "1.22 m, 1.83 m y 2.10 m" }
          ]
        },
        {
          title: "Láminas R-101 (6.10 m)",
          items: [
            { label: "Policarbonato Celular", detail: "Transparente" },
            {
              label: "Policarbonato Sólido",
              detail: "Blanca, Humo y Terracota"
            },
            { label: "PVC", detail: "Terracota" }
          ]
        },
        {
          title: "Teja Española e Instalación",
          items: [
            { label: "Lámina PVC tipo teja", detail: "Terracota a 6.13 m" },
            {
              label: "Accesorios",
              detail: "Perfiles H y U, cintas, silicón neutro y pijas"
            }
          ]
        }
      ],
      quotePrompt:
        "Hola Torino Glass, quiero cotizar Policarbonato Polynova o PVC tipo teja. Tipo, color y medidas: "
    },
    {
      id: "acero",
      index: "05",
      name: "Acero Inoxidable",
      shortName: "Acero Inox",
      headline: "Tubos acero inoxidable 304 calibre 18 a 6.10 m.",
      summary:
        "Resistencia a la intemperie para barandales, cancelería arquitectónica, pasamanos y jaladeras.",
      meta: "AISI 304 · CAL. 18 · 6.10 M",
      image: "assets/images/prod-acero.jpg",
      imageAlt:
        "Escalera flotante minimalista con pasamanos de tubo redondo y soportes de acero inoxidable 304 con barandal de cristal templado",
      brands: ["AISI 304 · Calibre 18"],
      groups: [
        {
          title: "Diámetros Disponibles (tramo de 6.10 m)",
          items: [
            { label: '1/2"', detail: "Acero inoxidable 304, calibre 18" },
            { label: '3/4"', detail: "Acero inoxidable 304, calibre 18" },
            { label: '1"', detail: "Acero inoxidable 304, calibre 18" },
            { label: '1 1/2"', detail: "Acero inoxidable 304, calibre 18" },
            { label: '2"', detail: "Acero inoxidable 304, calibre 18" }
          ]
        }
      ],
      quotePrompt:
        "Hola Torino Glass, quiero cotizar tubo de Acero Inoxidable 304 calibre 18 (tramo de 6.10 m). Diámetro y piezas: "
    }
  ],

  /**
   * Acabados reales de cristal listados en torinoglass.com.mx
   * para el comparador visual interactivo.
   */
  glassFinishes: [
    {
      id: "claro",
      name: "Cristal Claro",
      availability: "Crudo: 3, 4, 6 y 12 mm · Especial 10 mm · Templado",
      thicknesses: ["3 mm", "4 mm", "6 mm", "10 mm", "12 mm"],
      privacyLabel: "Transparencia alta",
      privacyScore: 15,
      solarLabel: "Entrada natural de luz",
      solarScore: 20,
      uses: "Ventanas, vitrinas, puertas, canceles de baño y cubiertas.",
      paneBg:
        "linear-gradient(135deg, rgba(220,240,235,0.28) 0%, rgba(190,224,218,0.16) 55%, rgba(255,255,255,0.34) 100%)",
      edgeColor: "linear-gradient(180deg, #98c7be 0%, #5b9990 50%, #3d756d 100%)",
      swatch: "#DCECE8",
      backdropFilter: "blur(0.4px)",
      sheenOpacity: 0.42
    },
    {
      id: "gris",
      name: "Gris",
      availability: "Crudo 6 mm · Templado (según disponibilidad)",
      thicknesses: ["6 mm", "10 mm"],
      privacyLabel: "Control visual medio",
      privacyScore: 58,
      solarLabel: "Atenúa deslumbramiento",
      solarScore: 68,
      uses: "Fachadas, ventanales expuestos al sol y divisiones sobrias.",
      paneBg:
        "linear-gradient(135deg, rgba(72,78,84,0.56) 0%, rgba(45,49,54,0.68) 55%, rgba(110,118,126,0.48) 100%)",
      edgeColor: "linear-gradient(180deg, #4f565d 0%, #2b3035 50%, #1c2024 100%)",
      swatch: "#4E555C",
      backdropFilter: "blur(0.4px)",
      sheenOpacity: 0.36
    },
    {
      id: "filtrasol",
      name: "Filtrasol",
      availability: "Crudo 6 mm · Templado (según disponibilidad)",
      thicknesses: ["6 mm", "10 mm"],
      privacyLabel: "Control visual medio-alto",
      privacyScore: 62,
      solarLabel: "Reducción de calor solar",
      solarScore: 76,
      uses: "Ventanas residenciales orientadas al poniente, balcones y fachadas.",
      paneBg:
        "linear-gradient(135deg, rgba(110,82,58,0.58) 0%, rgba(76,56,40,0.68) 55%, rgba(154,118,86,0.44) 100%)",
      edgeColor: "linear-gradient(180deg, #755840 0%, #4e3826 50%, #342417 100%)",
      swatch: "#6E523A",
      backdropFilter: "blur(0.4px)",
      sheenOpacity: 0.38
    },
    {
      id: "tintex",
      name: "Tintex (Verde)",
      availability: "Crudo 6 mm · Templado (según disponibilidad)",
      thicknesses: ["6 mm", "10 mm"],
      privacyLabel: "Tinte arquitectónico suave",
      privacyScore: 44,
      solarLabel: "Filtro solar moderado",
      solarScore: 62,
      uses: "Cancelería arquitectónica, oficinas, terrazas y fachadas luminosas.",
      paneBg:
        "linear-gradient(135deg, rgba(66,132,102,0.48) 0%, rgba(36,92,68,0.58) 55%, rgba(124,186,154,0.4) 100%)",
      edgeColor: "linear-gradient(180deg, #3c8665 0%, #21593f 50%, #153c2a 100%)",
      swatch: "#3E8464",
      backdropFilter: "blur(0.4px)",
      sheenOpacity: 0.4
    },
    {
      id: "azul",
      name: "Azul",
      availability: "Crudo 6 mm (consultar otras opciones)",
      thicknesses: ["6 mm"],
      privacyLabel: "Tinte medio",
      privacyScore: 50,
      solarLabel: "Luminosidad fría",
      solarScore: 60,
      uses: "Fachadas comerciales, antepechos y proyectos contemporáneos.",
      paneBg:
        "linear-gradient(135deg, rgba(62,126,162,0.46) 0%, rgba(34,82,114,0.58) 55%, rgba(132,188,218,0.38) 100%)",
      edgeColor: "linear-gradient(180deg, #4384a8 0%, #225474 50%, #15384f 100%)",
      swatch: "#3D7EA3",
      backdropFilter: "blur(0.4px)",
      sheenOpacity: 0.4
    },
    {
      id: "esmerilado",
      name: "Esmerilado (Claro / Gris / Verde)",
      availability: "Crudo 6 mm · Templado 6 mm y 10 mm (consultar)",
      thicknesses: ["6 mm", "10 mm"],
      privacyLabel: "Privacidad alta (difunde luz)",
      privacyScore: 92,
      solarLabel: "Luz suave sin visibilidad directa",
      solarScore: 64,
      uses: "Canceles de baño, puertas de oficina, consultorios y divisiones privadas.",
      paneBg:
        "linear-gradient(135deg, rgba(242,244,242,0.82) 0%, rgba(214,224,220,0.78) 55%, rgba(250,252,251,0.86) 100%)",
      edgeColor: "linear-gradient(180deg, #bed0ca 0%, #8ea89f 50%, #68847b 100%)",
      swatch: "#DDE4E1",
      backdropFilter: "blur(10px)",
      sheenOpacity: 0.28
    },
    {
      id: "reflecta",
      name: "Reflecta Plata",
      availability: "Especial — consultar espesor y disponibilidad",
      thicknesses: ["6 mm", "10 mm"],
      privacyLabel: "Efecto espejo exterior de día",
      privacyScore: 86,
      solarLabel: "Alta reflexión de radiación",
      solarScore: 90,
      uses: "Fachadas integrales, torres de oficinas y cancelería exterior.",
      paneBg:
        "linear-gradient(125deg, rgba(215,222,228,0.88) 0%, rgba(122,134,145,0.72) 40%, rgba(242,245,248,0.9) 62%, rgba(92,102,112,0.76) 100%)",
      edgeColor: "linear-gradient(180deg, #b8c2cc 0%, #6c7883 50%, #444d56 100%)",
      swatch: "#A8B3BE",
      backdropFilter: "blur(1px)",
      sheenOpacity: 0.65
    }
  ]
};

import { Product, Benefit, PaymentMethod, GalleryItem } from "./types";

export const productsData: Product[] = [
  {
    id: "polos",
    name: "Polos Deportivos Premium",
    description: "Polos de alta resistencia y máxima transpirabilidad con tecnología de sublimado digital completo. Diseños vibrantes que nunca pierden el color.",
    image: "/src/assets/images/polo_deportivo_1782576540032.jpg",
    images: [
      "/src/assets/images/polo_deportivo_1782576540032.jpg",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Camisetas",
    features: ["Tecnología Dry-Fit de secado rápido", "Protección UV integrada en tela", "Costuras planas reforzadas anti-roce", "Sublimación 100% personalizada"],
    price: 30
  },
  {
    id: "shorts",
    name: "Shorts Deportivos Profesionales",
    description: "Confeccionados con tejidos ligeros y de alta flexibilidad. Ideales para fútbol, básquet, vóley y entrenamientos de alta intensidad.",
    image: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Pantalones",
    features: ["Pretina elástica ergonómica", "Cordón de ajuste interno plano", "Aberturas laterales para mayor movilidad", "Tejido microperforado ultra liviano"],
    price: 20
  },
  {
    id: "casacas",
    name: "Casacas Deportivas Cortaviento",
    description: "Casacas de protección térmica y resistencia al viento. Diseñadas para precalentamiento, viajes de equipo y climas adversos.",
    image: "/src/assets/images/casaca_deportiva_1782576565180.jpg",
    images: [
      "/src/assets/images/casaca_deportiva_1782576565180.jpg",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502224562085-639556652f33?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Casacas y Busos",
    features: ["Cierres con tecnología impermeable", "Bolsillos laterales con cremallera", "Forro interno de malla transpirable", "Puños ajustables y cuello alto"],
    price: 80
  },
  {
    id: "busos",
    name: "Busos Deportivos Completos",
    description: "Conjuntos institucionales de casaca y pantalón para colegios, clubes, empresas y delegaciones deportivas. Calce elegante e industrial.",
    image: "/src/assets/images/buso_deportivo_1782576579235.jpg",
    images: [
      "/src/assets/images/buso_deportivo_1782576579235.jpg",
      "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Casacas y Busos",
    features: ["Material microporoso termo-regulador", "Pantalones con corte semi-entallado", "Cremalleras de alta durabilidad en botamanga", "Resistencia extrema a múltiples lavados"],
    price: 120
  },
  {
    id: "medias",
    name: "Medias Deportivas Técnicas",
    description: "Medias de fútbol y deportes de contacto de alto rendimiento. Diseñadas para amortiguar el impacto y prevenir deslizamientos.",
    image: "https://images.unsplash.com/photo-1580087442651-7efdcdb11548?w=600&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1580087442651-7efdcdb11548?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Accesorios",
    features: ["Tejido elástico de soporte en el arco", "Talón y punta acolchada con algodón", "Compresión gradual que estimula el retorno", "Materiales que evitan la proliferación bacteriana"],
    price: 15
  },
  {
    id: "uniformes",
    name: "Uniformes Deportivos Completos",
    description: "Equipamiento total para tu equipo o club. Incluye camiseta sublimada con nombre y número, shorts ergonómicos y medias técnicas a tono.",
    image: "/src/assets/images/uniforme_completo_1782576552635.jpg",
    images: [
      "/src/assets/images/uniforme_completo_1782576552635.jpg",
      "https://images.unsplash.com/photo-1516731415730-0c641909a302?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Uniformes",
    features: ["Personalización ilimitada de dorsales y logos", "Ajuste perfecto adaptado a cada deporte", "Descuentos corporativos por volumen", "Telas micro-gofradas de alta gama"],
    price: 60
  },
  {
    id: "banderolas",
    name: "Banderolas e Indumentaria de Barra",
    description: "Banderolas gigantes, estandartes e indumentaria de apoyo para hinchadas, clubes oficiales e instituciones educativas.",
    image: "/src/assets/images/banderola_deportiva_1782576592266.jpg",
    images: [
      "/src/assets/images/banderola_deportiva_1782576592266.jpg",
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1540747737956-3787217a28fa?w=600&auto=format&fit=crop&q=80"
    ],
    category: "Accesorios",
    features: ["Impresión por sublimación de alta definición", "Ojales metálicos reforzados para anclaje", "Tela tafetán de alta tenacidad ultra resistente", "Colores idénticos a los pantones de tu club"],
    price: 40
  }
];

export const benefitsData: Benefit[] = [
  {
    title: "Excelente Calidad",
    description: "Telas premium, hilos de alta tenacidad y procesos de confección certificados para asegurar la máxima vida útil de cada prenda.",
    icon: "Award"
  },
  {
    title: "Diseños Personalizados",
    description: "Área de diseño propia. Creamos bocetos y mockups únicos que representen el espíritu y colores exactos de tu equipo.",
    icon: "Palette"
  },
  {
    title: "Entrega Rápida",
    description: "Tiempos de producción optimizados y despachos puntuales. Sabemos lo importante que es llegar a tiempo para tu campeonato.",
    icon: "Zap"
  },
  {
    title: "Atención Personalizada",
    description: "Asesoramiento uno a uno para elegir las mejores telas, cortes y detalles técnicos adecuados para tu disciplina.",
    icon: "HeartHandshake"
  },
  {
    title: "Materiales Resistentes",
    description: "Insumos tecnológicos con propiedades de absorción de humedad, elasticidad bidireccional y resistencia al roce extremo.",
    icon: "ShieldCheck"
  },
  {
    title: "Amplia Experiencia",
    description: "Años vistiendo a clubes amateurs, equipos profesionales, ligas de colegios, universidades y corporaciones en todo el país.",
    icon: "History"
  }
];

export const paymentMethodsData: PaymentMethod[] = [
  {
    name: "Efectivo",
    description: "Pago directo en nuestro taller u oficina al momento del adelanto o la entrega de los uniformes.",
    iconName: "Coins",
    color: "from-neutral-800 to-neutral-900"
  },
  {
    name: "Yape",
    description: "Transferencia rápida y 100% segura mediante código QR o número telefónico directo.",
    iconName: "Smartphone",
    color: "from-teal-600 to-teal-800"
  },
  {
    name: "Transferencia Bancaria",
    description: "Aceptamos abonos vía BCP, BBVA, Interbank y cuentas interbancarias desde cualquier banco nacional.",
    iconName: "Building2",
    color: "from-blue-600 to-blue-800"
  }
];

export const galleryItemsData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Camiseta de Fútbol Sublimada",
    category: "Camisetas",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gal-2",
    title: "Conjunto de Vóley Femenino",
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1592656094267-764a4515907f?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gal-3",
    title: "Casaca de Presentación Club",
    category: "Casacas y Busos",
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gal-4",
    title: "Shorts de Juego en Cancha",
    category: "Pantalones",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gal-5",
    title: "Entrenamiento de Básquetbol",
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gal-6",
    title: "Precalentamiento Deportivo",
    category: "Casacas y Busos",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80"
  }
];

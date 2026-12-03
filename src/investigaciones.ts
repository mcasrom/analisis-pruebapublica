export type Investigacion = {
  slug: string;
  nombre: string;
  pregunta: string;
  tesis: string;
  resumen: string;
  articulos: string[];
  pendientes: string[];
  noEs: string[];
};

export const INVESTIGACIONES: Investigacion[] = [
  {
    slug: 'poder-invisible',
    nombre: 'El poder invisible',
    pregunta: '¿Quién controla la energía, las comunicaciones, la computación y las rutas de las que depende el poder?',
    tesis:
      'La geopolítica no se decide solo en las fronteras. Se decide en cables, chips, satélites, puertos, redes eléctricas y centros de datos.',
    resumen:
      'Una investigación sobre las infraestructuras que sostienen la economía y la seguridad, y sobre las dependencias que crean.',
    articulos: [
      'geopolitica-cables-2026',
      'geopolitica-petroleo-2026',
      'geopolitica-oleoductos-2026',
      'geopolitica-estrechos-2026',
      'geopolitica-espacio-2026',
      'geopolitica-ia-2026',
      'geopolitica-datoesfera-2026',
      'la-frontera-del-silicio',
      'geopolitica-artico-2026',
    ],
    pendientes: [
      'Los centros de datos como infraestructura de poder.',
      'La electricidad y las interconexiones como instrumento geopolítico.',
      'GNSS y soberanía tecnológica: qué ocurre cuando se pierde la navegación satelital.',
      'Puertos estratégicos y dependencia exterior.',
      'La diferencia entre accidente, sabotaje y amenaza en infraestructuras críticas.',
    ],
    noEs: [
      'No atribuye sabotajes ni intenciones sin evidencia.',
      'No confunde capacidad técnica con voluntad política.',
      'No convierte una dependencia económica en una operación de influencia.',
    ],
  },
  {
    slug: 'soberania-europea',
    nombre: 'La soberanía estratégica europea',
    pregunta: '¿Puede Europa defender sus intereses sin depender de capacidades ajenas?',
    tesis:
      'El debate de defensa no se mide solo en porcentaje del PIB. Importan la munición, la logística, la industria, la inteligencia, el transporte estratégico y la capacidad de decidir.',
    resumen:
      'Una investigación sobre lo que Europa controla, lo que compra fuera y lo que no puede sostener en un conflicto prolongado.',
    articulos: [
      'articulo-5-otan-defensa-colectiva',
      'doctrinas-101-autonomia-estrategica',
      'espana-gasto-defensa-1977-2025-salto-estrategico',
      'shenzhen-silla-vacia-europa',
      'presupuesto-europeo-2028-2034-poder-autonomia-estrategica',
      'geopolitica-aranceles-2026',
      'quien-paga-el-arancel-2026',
      'otan-umbral-hibrido-detectar-no-es-decidir',
    ],
    pendientes: [
      'La OTAN y el flanco sur: qué amenazas quedan fuera del debate europeo.',
      'El problema industrial de la defensa europea.',
      'La guerra de desgaste: munición, mantenimiento y logística.',
      'La seguridad de los cables submarinos europeos.',
      'La autonomía tecnológica: chips, IA y nube.',
    ],
    noEs: [
      'No reduce la defensa al gasto.',
      'No confunde autonomía con autarquía.',
      'No atribuye intenciones a Estados por su retórica.',
    ],
  },
  {
    slug: 'mediterraneo-occidental',
    nombre: 'El Mediterráneo occidental',
    pregunta: '¿Quién manda en el espacio estratégico entre España, Marruecos, Argelia y el Sahel?',
    tesis:
      'Marruecos y Argelia no compiten solo por territorio. Compiten por rutas, influencia, energía, relación con Europa y posición frente a Estados Unidos.',
    resumen:
      'Una investigación sobre el Estrecho, el Magreb, el Sahel y las fronteras de Ceuta y Melilla, con documentos y límites explícitos.',
    articulos: [
      'frontera-sur-2026',
      'marruecos-2026-cinco-tableros',
      'el-mapa-de-intereses',
      'el-tablero-antes-de-la-tormenta',
      'ceuta-cuatro-capas',
      'ceuta-melilla-2026-crisis-migratoria-arma-diplomatica',
      'ceuta-factura-2026',
      'geopolitica-migraciones-2026',
      'mauritania-bisagra-vulnerable',
      'migracion-guerra-hibrida',
      'puente-ceuta-2026-frase-triunfalismo',
      'lo-que-amplifico-la-crisis-de-ceuta',
    ],
    pendientes: [
      'El Estrecho de Gibraltar como espacio de seguridad y logística.',
      'Marruecos y Argelia: dos modelos de poder regional.',
      'El Sahel y la frontera sur europea.',
      'Ceuta y Melilla: soberanía, vulnerabilidad y disuasión.',
    ],
    noEs: [
      'No convierte toda crisis migratoria en guerra híbrida.',
      'No atribuye autoría a un Estado por el origen de una publicación.',
      'No confunde volumen informativo con coordinación.',
    ],
  },
];

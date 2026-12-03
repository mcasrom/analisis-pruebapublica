export type Fuente = { label: string; url: string };
export type Actor = {
  slug: string;
  nombre: string;
  tipo: string;
  sede: string;
  corte: string;
  resumen: string;
  claves: { label: string; value: string }[];
  objetivos: string[];
  capacidades: string[];
  dependencias: string[];
  vulnerabilidades: string[];
  espana: string[];
  articulos: string[];
  fuentes: Fuente[];
  limites: string[];
};

export const ACTORES: Actor[] = [
  {
    slug: 'marruecos',
    nombre: 'Marruecos',
    tipo: 'Estado · monarquía constitucional',
    sede: 'Rabat',
    corte: '2026-12-03',
    resumen:
      'Vecino sur de España, actor central del Magreb y del Sáhara Occidental. Su política exterior combina relación con Europa y Estados Unidos, presión diplomática y una economía con dependencias energéticas e hídricas.',
    claves: [
      { label: 'Sistema político', value: 'Monarquía constitucional con Parlamento; el rey conserva competencias políticas relevantes.' },
      { label: 'Posición regional', value: 'Magreb occidental, fachada atlántica y mediterránea; frontera con Ceuta y Melilla.' },
      { label: 'Economía', value: 'Servicios, turismo, industria y agricultura; dependencia energética exterior.' },
      { label: 'Marco de referencia', value: 'Constitución de 2011 y diplomacia real; no es una democracia parlamentaria plena.' },
    ],
    objetivos: [
      'Consolidar su posición en el Sáhara Occidental mediante el plan de autonomía.',
      'Preservar la relación estratégica con Estados Unidos y la UE sin renunciar a su margen de autonomía.',
      'Presentarse como puerta africana y socio fiable en seguridad y migración.',
    ],
    capacidades: [
      'Fuerzas armadas con compras exteriores y creciente gasto militar; capacidades concretas deben consultarse en fuentes especializadas.',
      'Diplomacia activa en África, América Latina y organismos multilaterales.',
      'Control de fronteras y gestión de flujos migratorios como palanca política.',
    ],
    dependencias: [
      'Energía importada y exposición a precios internacionales.',
      'Agua: estrés hídrico y dependencia de infraestructura de desalación y embalses.',
      'Turismo y remesas como fuentes sensibles de divisas.',
    ],
    vulnerabilidades: [
      'Tensión estructural con Argelia y cierre de fronteras.',
      'Cuestión del Sáhara: coste diplomático y de derechos humanos.',
      'Dependencia de la UE como mercado y socio regulatorio.',
    ],
    espana: [
      'Vecindad, comercio, migración y seguridad fronteriza.',
      'Ceuta y Melilla como puntos de fricción política y de cooperación práctica.',
      'El Sáhara Occidental condiciona la relación bilateral y la posición española.',
    ],
    articulos: [
      'marruecos-2026-cinco-tableros',
      'el-mapa-de-intereses',
      'el-tablero-antes-de-la-tormenta',
      'frontera-sur-2026',
      'ceuta-melilla-2026-crisis-migratoria-arma-diplomatica',
      'ceuta-cuatro-capas',
    ],
    fuentes: [
      { label: 'Gobierno de Marruecos', url: 'https://www.maroc.ma/es' },
      { label: 'Banco Mundial · Marruecos', url: 'https://www.worldbank.org/en/country/morocco/overview' },
      { label: 'FMI · Marruecos', url: 'https://www.imf.org/en/Countries/MAR' },
      { label: 'SIPRI · gasto militar', url: 'https://www.sipri.org/databases/milex' },
    ],
    limites: [
      'No es una evaluación de amenaza ni una atribución de intenciones.',
      'No incluye cifras militares o económicas sin fuente actualizada.',
      'La política interior y la sucesión no se tratan aquí en detalle.',
    ],
  },
  {
    slug: 'argelia',
    nombre: 'Argelia',
    tipo: 'Estado · república presidencial',
    sede: 'Argel',
    corte: '2026-12-03',
    resumen:
      'Potencia energética del Magreb y actor central del Sáhara Occidental. Su relación con Marruecos estructura buena parte de la seguridad regional; su economía depende del gas y del petróleo.',
    claves: [
      { label: 'Sistema político', value: 'República presidencial con Parlamento; fuerte peso del Ejército y de la seguridad en la política.' },
      { label: 'Posición regional', value: 'Magreb central; frontera con Marruecos cerrada y salida al Mediterráneo.' },
      { label: 'Economía', value: 'Hidrocarburos, gas natural y renta pública; diversificación limitada.' },
      { label: 'Marco de referencia', value: 'Constitución y presidencia; no es una monarquía.' },
    ],
    objetivos: [
      'Mantener su influencia en el Sáhara Occidental y su papel en el Magreb.',
      'Conservar autonomía estratégica frente a Europa, Estados Unidos y Rusia.',
      'Sostener la renta del gas y la estabilidad interna mediante gasto público.',
    ],
    capacidades: [
      'Fuerzas armadas numerosas y compras exteriores; las cifras deben verificarse en fuentes especializadas.',
      'Diplomacia energética y relación con Rusia y China.',
      'Control de fronteras y presión política en el Sahel.',
    ],
    dependencias: [
      'Hidrocarburos: gas y petróleo como eje de exportaciones y presupuesto.',
      'Importación de bienes industriales y tecnología.',
      'Estabilidad de precios energéticos y demanda europea.',
    ],
    vulnerabilidades: [
      'Dependencia fiscal del gas y del petróleo.',
      'Desempleo juvenil y presión social.',
      'Aislamiento relativo por la crisis con Marruecos y la cuestión del Sáhara.',
    ],
    espana: [
      'Proveedor energético relevante; el gas argelino pesa en la relación bilateral.',
      'La crisis con Marruecos y el Sáhara condicionan la diplomacia española.',
      'Cooperación migratoria y de seguridad en el Mediterráneo occidental.',
    ],
    articulos: [
      'el-mapa-de-intereses',
      'el-tablero-antes-de-la-tormenta',
      'marruecos-2026-cinco-tableros',
      'geopolitica-migraciones-2026',
    ],
    fuentes: [
      { label: 'Ministerio de Asuntos Exteriores de Argelia', url: 'https://www.mfa.gov.dz' },
      { label: 'Banco Mundial · Argelia', url: 'https://www.worldbank.org/en/country/algeria/overview' },
      { label: 'FMI · Argelia', url: 'https://www.imf.org/en/Countries/DZA' },
      { label: 'SIPRI · gasto militar', url: 'https://www.sipri.org/databases/milex' },
    ],
    limites: [
      'No es una evaluación de amenaza ni una atribución de intenciones.',
      'No se publican cifras de fuerzas o reservas sin fuente actualizada.',
      'La política interna argelina requiere una ficha propia más detallada.',
    ],
  },
  {
    slug: 'otan',
    nombre: 'OTAN',
    tipo: 'Organización internacional · alianza militar',
    sede: 'Bruselas',
    corte: '2026-12-03',
    resumen:
      'Alianza militar intergubernamental creada en 1949. Su valor no está solo en el artículo 5: también en planificación, estándares, mandos, inteligencia compartida y disuasión. La defensa europea se entiende dentro y fuera de ella.',
    claves: [
      { label: 'Naturaleza', value: 'Alianza intergubernamental; las decisiones requieren consenso.' },
      { label: 'Artículo 5', value: 'Compromiso de defensa colectiva; no es automático ni ilimitado: exige decisión política y ámbito geográfico.' },
      { label: 'España', value: 'Miembro desde 1982; participa en mandos, misiones y planificación.' },
      { label: 'Economía de defensa', value: 'Gasto, industria, munición, logística y sostenimiento, no solo porcentaje del PIB.' },
    ],
    objetivos: [
      'Disuasión y defensa colectiva frente a amenazas armadas.',
      'Mantener la cohesión política y la interoperabilidad de los aliados.',
      'Gestionar crisis y apoyar la seguridad del flanco este y del flanco sur.',
    ],
    capacidades: [
      'Mandos y planificación conjunta; estándares y doctrina común.',
      'Fuerzas de respuesta y misiones; capacidades nacionales aportadas por los aliados.',
      'Infraestructura de inteligencia, vigilancia y comunicación compartida.',
    ],
    dependencias: [
      'Capacidades militares nacionales y presupuestos de defensa.',
      'Industria y cadenas de suministro de munición y equipos.',
      'Cohesión política entre aliados con intereses distintos.',
    ],
    vulnerabilidades: [
      'Fragmentación industrial y dependencia de proveedores externos.',
      'Debate sobre reparto de carga y autonomía europea.',
      'Dificultad de sostener conflictos largos con munición y logística limitadas.',
    ],
    espana: [
      'España es miembro desde 1982 y participa en mandos, misiones y planificación aliada.',
      'La defensa española se planifica en marcos nacional, UE y OTAN.',
      'El flanco sur y el Mediterráneo son su área de interés directo.',
    ],
    articulos: [
      'espana-gasto-defensa-1977-2025-salto-estrategico',
      'doctrinas-101-autonomia-estrategica',
      'shenzhen-silla-vacia-europa',
      'espana-amenazas-hibridas-radar-fimi',
    ],
    fuentes: [
      { label: 'OTAN · sitio oficial', url: 'https://www.nato.int/' },
      { label: 'OTAN · países miembros', url: 'https://www.nato.int/cps/en/natohq/topics_52044.htm' },
      { label: 'SIPRI · gasto militar', url: 'https://www.sipri.org/databases/milex' },
      { label: 'UE · defensa', url: 'https://defence-industry-space.ec.europa.eu/' },
    ],
    limites: [
      'No es una evaluación de amenaza ni una atribución de intenciones.',
      'No se confunde capacidad con disposición política a usarla.',
      'El artículo 5 exige análisis jurídico y político caso por caso.',
    ],
  },
];

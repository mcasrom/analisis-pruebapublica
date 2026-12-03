export type Linea = {
  slug: string;
  nombre: string;
  resumen: string;
  tipo?: 'archivo';
};

export const LINEAS: Linea[] = [
  {
    slug: 'orden-internacional',
    nombre: 'Orden internacional',
    resumen:
      'Doctrinas, grandes potencias y reglas del sistema: cómo se ordena el mundo y quién intenta cambiarlo.',
  },
  {
    slug: 'seguridad-defensa',
    nombre: 'Seguridad y defensa',
    resumen:
      'OTAN, disuasión, gasto, industria, zona gris y amenazas híbridas. Qué se puede observar y qué no.',
  },
  {
    slug: 'frontera-sur-mediterraneo',
    nombre: 'Frontera Sur y Mediterráneo',
    resumen:
      'Marruecos, Argelia, Sahel, Estrecho, Ceuta y Melilla: competencia regional, migración y seguridad.',
  },
  {
    slug: 'poder-instituciones',
    nombre: 'Poder e instituciones',
    resumen:
      'Democracia, elecciones, rendición de cuentas, medios y movimientos sociales. Cómo se ejerce el poder dentro.',
  },
  {
    slug: 'economia-soberania',
    nombre: 'Economía y soberanía',
    resumen:
      'Energía, comercio, chips, infraestructuras y vivienda: las dependencias materiales del poder.',
  },
  {
    slug: 'metodo-fabulas',
    nombre: 'Método y fábulas',
    resumen:
      'Cómo se construye un análisis: fuentes, límites, riesgo y las fábulas que ayudan a pensar el método.',
  },
  {
    slug: 'archivo-29n',
    nombre: 'Archivo 29-N',
    resumen:
      'Serie cerrada de las elecciones generales de 2026. Contexto, método y balance; no pronóstico.',
    tipo: 'archivo',
  },
];

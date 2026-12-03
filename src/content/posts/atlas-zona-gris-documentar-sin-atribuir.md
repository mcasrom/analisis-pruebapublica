---
title: "Atlas Zona Gris: documentar la infraestructura crítica sin atribuir"
description: "23 acontecimientos, 9 categorías y 0 confirmados. Qué puede y qué no puede decir un atlas documental de infraestructura crítica."
pubDate: 2026-12-02T16:20:00Z
author: "M. Castillo"
assisted: "GenAI (documentación, contraste y redacción asistida)"
tags: ["zona gris", "infraestructura crítica", "OSINT", "seguridad", "geopolítica", "datos abiertos", "Atlas Zona Gris"]
categoria: "análisis"
image: "/atlas-zona-gris-og.png"
image_alt: "Tarjeta de Atlas Zona Gris con un mapa real de 23 acontecimientos, 9 con ubicación documentada y la leyenda de verificación."
abstract_en: "Atlas Zona Gris is a documentary observatory of incidents affecting critical infrastructure. Its current capture contains 23 events, 12 documented, 11 pending and 0 confirmed. It records dates, places and sources; it does not attribute authorship or turn a threat into an attack."
resumen:
  - "La captura actual contiene 23 acontecimientos, 9 categorías, 12 documentados, 11 pendientes y 0 confirmados."
  - "El atlas separa documento, incidente, amenaza y atribución. No convierte una coincidencia en coordinación ni una alerta en ataque."
  - "La limitación principal no es el volumen: es la cobertura desigual de fuentes y la falta de series históricas en varios dominios."
serie: "Método"
serie_numero: 3
faq:
  - q: "¿Qué significa que haya 0 confirmados?"
    a: "Que ningún registro ha alcanzado el umbral de confirmación del método. No significa que no haya incidentes ni amenazas: significa que el atlas no presenta como hecho confirmado lo que sus fuentes no permiten sostener."
  - q: "¿El atlas atribuye los incidentes a Rusia, China o Marruecos?"
    a: "No. Registra la atribución cuando una fuente oficial o una reivindicación la aporta, y la marca como tal. La ausencia de atribución es un resultado válido y frecuente."
  - q: "¿Los 23 acontecimientos son un censo?"
    a: "No. Son los registros que la matriz de fuentes ha capturado y revisado. La ausencia de un país o un dominio en el mapa no demuestra ausencia de actividad: demuestra un límite de cobertura."
  - q: "¿Por qué no hay un índice único de amenaza?"
    a: "Porque mezclaría dominios con madurez distinta y convertiría el volumen de noticias en una falsa medida de riesgo. El atlas publica registros, estados y límites, no una puntuación agregada."
auditoria_editorial:
  fecha: 2026-12-02
  tesis: 2
  evidencia: 2
  contraste: 2
  causalidad: 2
  conclusiones: 2
draft: false
linea: "metodo-fabulas"
---

He publicado **Atlas Zona Gris**, un observatorio documental de incidentes en infraestructuras y servicios esenciales. La primera captura contiene **23 acontecimientos**, **9 categorías**, **12 documentados**, **11 pendientes** y **0 confirmados**. No es un sistema de alerta temprana ni un atribuidor automático. Es un registro con fecha, lugar, estado y fuente.

<figure style="margin:1.6rem 0;text-align:center">
  <img src="/atlas-zona-gris-mapa.png" alt="Captura real del mapa de Atlas Zona Gris: 23 acontecimientos visibles, 9 con coordenada documentada y leyenda de estados confirmado, documentado y pendiente." width="2240" height="1162" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:10px;border:1px solid #e2e8f0">
  <figcaption style="font-size:.85rem;color:#555;margin-top:.4rem">Captura real del mapa. Los marcadores solo aparecen cuando hay una ciudad o región documentada; no son coordenadas exactas del incidente.</figcaption>
</figure>

## Qué es

Atlas Zona Gris reúne acontecimientos que afectan a aeropuertos, ferrocarril, ciberseguridad, GNSS, energía, telecomunicaciones, cables submarinos y protección civil. Cada ficha indica:

- qué ocurrió;
- cuándo;
- dónde, solo si hay una ubicación documentada;
- qué fuente lo sostiene;
- qué estado de verificación tiene;
- qué atribución consta, si existe.

La captura actual tiene **32 enlaces de fuente**, **9 registros con ubicación documentada** y **14 sin coordenada única**. Esos 14 no se colocan en el mapa con una posición inventada: quedan en la lista.

## Qué no es

No es un detector de operaciones híbridas. No afirma que un incidente sea un ataque coordinado. No atribuye autoría por inferencia. No convierte una amenaza, una alerta o una reivindicación en un hecho confirmado.

Tampoco es un censo. La ausencia de registros en una región no demuestra que no ocurra nada allí. Significa que la matriz de fuentes no ha capturado un acontecimiento con ubicación documentada. La página de [cobertura](https://zonagris.pruebapublica.com/cobertura.html) separa el ámbito de la consulta, los candidatos y los registros localizados.

## Por qué 23 y no 31

La captura anterior tenía 31 registros; la actual tiene 23. La reducción responde a una **cuarentena editorial** de duplicados, contexto, política y piezas que no sostenían un acontecimiento, junto con la incorporación posterior de nuevos registros. No se borraron para maquillar el mapa; se retiraron de la superficie probatoria.

La reducción es una señal de método, no de fracaso. Un atlas que solo crece es un agregador. Un atlas que revisa y descarta es un archivo.

## Los tres estados

- **Confirmado:** el acontecimiento está acreditado con evidencia suficiente según el método. Hoy hay **0**.
- **Documentado:** existe fuente y revisión del acontecimiento, pero no necesariamente de todas sus circunstancias.
- **Pendiente:** candidato que requiere revisión antes de elevar su nivel. No significa falso.

Ningún registro automático se publica como confirmado. La puerta es humana.

## La capa primaria no es el mapa

Además del registro de acontecimientos, el proyecto mantiene una capa de **155 documentos primarios** de **seis fuentes**: CERT-EU, JPCERT/CC, CERT.br, NCSC-UK, EASA y CERT-FR. Son documentos institucionales, no incidentes. No entran en el mapa ni se cuentan como acontecimientos.

Esa separación evita el error más común en OSINT: sumar alertas, comunicados y noticias como si fueran incidentes equivalentes.

## La limitación principal

La debilidad del atlas no es tener 23 registros. Es la **cobertura desigual**: la matriz es todavía europea y occidental. Hay regiones con poca capacidad de observación y dominios sin serie histórica suficiente.

Por eso no hay un índice agregado de amenaza. Sumar aeropuertos, GNSS, ciberataques y ferrocarril en una sola cifra daría una apariencia de medición que los datos no sostienen.

El proyecto declara además que la frecuencia de noticias no es la frecuencia real de incidentes. Un aumento de cobertura periodística, una nueva obligación de notificación o la repetición de una misma pieza pueden parecer una tendencia sin serlo.

## Por qué lo publico ahora

Porque el valor de un observatorio documental no está en esperar a tener 500 registros. Está en hacer visible el método desde el primer día: qué entra, qué queda fuera, qué se puede afirmar y qué no.

Atlas Zona Gris es un proyecto experimental, independiente y de código abierto. La versión pública es la **0.1.2**. No es una institución ni pretende sustituir a los sistemas de alerta de los organismos competentes.

La regla es sencilla: **primero la evidencia; después, el análisis**.

[Atlas Zona Gris](https://zonagris.pruebapublica.com/?utm_source=analisis&utm_medium=article&utm_campaign=atlas-zona-gris) · [Método](https://zonagris.pruebapublica.com/metodologia.html) · [Cobertura](https://zonagris.pruebapublica.com/cobertura.html) · [Código en GitHub](https://github.com/mcasrom/zona-gris-atlas).

Para el marco conceptual, [zona gris, guerra híbrida e injerencia](/posts/zona-gris-guerra-hibrida-injerencia-extranjera/) sigue siendo la referencia: documentar no es atribuir.

## Fuentes

- [Atlas Zona Gris](https://zonagris.pruebapublica.com/), captura del 2 de diciembre de 2026.
- [Atlas Zona Gris · Método](https://zonagris.pruebapublica.com/metodologia.html).
- [Atlas Zona Gris · Cobertura](https://zonagris.pruebapublica.com/cobertura.html).
- [Atlas Zona Gris · Fuentes](https://zonagris.pruebapublica.com/fuentes.html).
- [Repositorio en GitHub](https://github.com/mcasrom/zona-gris-atlas).

*Nota de elaboración:* este texto se apoya en la captura pública y la documentación enlazada. Lo he elaborado con asistencia de IA para investigación, contraste y redacción, bajo criterio y supervisión editorial humanos. Las cifras son una foto fechada; no son un censo ni una atribución. @pruebapublica · analisis.pruebapublica.com

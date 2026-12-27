---
title: "España 2026: el año en que los datos quedaron a la intemperie"
description: "8.861 brechas notificadas a la AEPD hasta noviembre, tres presiones distintas y cinco preguntas para 2027."
abstract_en: "Between January and November 2026, Spain's data protection authority (AEPD) received 8,861 breach notifications, more than three times the 2,765 reported in all of 2025. This analysis separates criminal cybercrime, hacktivism and state-linked activity, examines the role of AI and supply chains, and sets out five questions for 2027. Figures attributed to attackers are marked as such; recent cases remain under investigation and no single authorship is established."
pubDate: 2026-12-27
author: "M. Castillo"
assisted: "GenAI (documentación, estructura, contraste de fuentes y redacción asistida); supervisión y verificación final del autor"
tags: ["ciberseguridad", "geopolítica", "España", "inteligencia artificial", "protección de datos", "hacktivismo", "ransomware", "NIS2", "2027"]
hashtags: "#Ciberseguridad #España #Geopolítica #IA #DatosPersonales #2027"
categoria: "análisis"
linea: "seguridad-defensa"
image: "/espana-2026-datos-intemperie-og.png"
image_alt: "España 2026: el año en que los datos quedaron a la intemperie. 8.861 brechas notificadas a la AEPD entre enero y noviembre."
resumen:
  - "La AEPD recibió 8.861 notificaciones de brechas entre enero y noviembre de 2026, más que triplicando las 2.765 de todo 2025; no todas las brechas equivalen a ciberataques."
  - "La oleada mezcla cibercrimen, hacktivismo y actores ligados a Estados; no hay una autoría única acreditada ni una conexión directa probada entre los casos de diciembre."
  - "La IA abarata y acelera el ataque, pero no sustituye la higiene básica: inventario, permisos, parcheo, proveedores y respuesta."
  - "El impacto recae sobre empresas, administraciones y ciudadanos; la comunicación tardía y la falta de datos únicos agravan el daño."
  - "Los escenarios para 2027 son un juicio propio: presión sostenida con fraude dirigido, corrección institucional o salto de gravedad en un servicio esencial."
faq:
  - q: "¿Toda brecha notificada a la AEPD es un ciberataque?"
    a: "No. Una brecha de datos puede deberse a un acceso no autorizado, pero también a errores humanos, pérdidas de soportes o fallos de configuración. Además, un incidente en un proveedor puede generar muchas notificaciones."
  - q: "¿Los casos de diciembre de 2026 son una sola campaña coordinada?"
    a: "No está acreditado. Que varios incidentes coincidan en el calendario no prueba que compartan autor, técnica o proveedor. Cada caso requiere su propia investigación; la atribución pública sigue abierta."
  - q: "¿Los 43 millones de avisos son 43 millones de personas afectadas?"
    a: "No necesariamente. La cifra agrupa avisos comunicados o previstos y una misma persona puede recibir varios; tampoco equivale al número de titulares únicos afectados."
  - q: "¿Qué significan los escenarios y probabilidades para 2027?"
    a: "Son una valoración analítica del autor para ordenar la incertidumbre, no una predicción estadística ni una probabilidad medida. Sirven para identificar señales que conviene vigilar."
draft: false
no_social: true
social_x: "España 2026: 8.861 brechas notificadas a la AEPD hasta noviembre, más que triplicando 2025. Cibercrimen, hacktivismo y defensas desiguales: balance y claves para 2027. #Ciberseguridad #España #IA"
social_bsky: "España 2026: 8.861 brechas notificadas a la AEPD hasta noviembre, más que triplicando 2025. Cibercrimen, hacktivismo y defensas desiguales: balance y claves para 2027. #Ciberseguridad #España #IA"
---
**La tesis:** en 2026 España no ha sufrido *un* gran ciberataque, sino la coincidencia de tres presiones distintas: un cibercrimen más rápido gracias a la inteligencia artificial, un hacktivismo ligado a los conflictos internacionales y unas defensas, públicas y privadas, que no han avanzado al mismo ritmo. Confundir las tres lleva a diagnósticos equivocados.

*27 de diciembre de 2026 · M. Castillo*

> **Cómo leer este análisis.** Distingo tres planos: los hechos con fuente, las atribuciones no acreditadas y mi valoración. Las cifras atribuidas a atacantes se señalan como tales; los escenarios de 2027 son un juicio analítico, no una predicción. Este texto amplía el balance del 23 de diciembre sobre [Ciberseguridad en España 2026: ¿estamos preparados?](/posts/ciberseguridad-espana-2026-percepcion-preparacion/).

<figure style="margin:1.8rem 0;text-align:left">
  <video controls preload="none" playsinline poster="/espana-bajo-ataque-2026-poster.jpg" width="1280" height="720" style="width:100%;height:auto;border-radius:12px;background:#0b1026" aria-label="Vídeo de síntesis: cronología de incidentes y brechas notificadas a la AEPD en 2026">
    <source src="/espana-bajo-ataque-2026.mp4" type="video/mp4">
    Tu navegador no reproduce el vídeo. <a href="/espana-bajo-ataque-2026.mp4">Abrir el vídeo horizontal (51 s, MP4)</a>.
  </video>
  <figcaption style="margin-top:.6rem;font-size:.9rem;color:#64748b">Vídeo de síntesis (51 s, 1920×1080): cronología, focos por comunidad y magnitud de la oleada. Elaboración propia con datos de las fuentes citadas. Las cifras y el contexto se desarrollan en el texto.</figcaption>
</figure>

## 1. Las cifras

| Indicador | Dato | Fuente |
|---|---|---|
| Brechas notificadas a la AEPD, enero–noviembre 2026 | 8.861 | [1] |
| Brechas notificadas en todo 2025 | 2.765 | [2] |
| Octubre 2026 | 1.576 | [3] |
| Noviembre 2026 | 1.771 | [1] |
| Incidentes gestionados por INCIBE en 2025 | 122.223 (+26 %) | [4] |
| Avisos a afectados en noviembre 2026 (comunicados o previstos) | unos 43 millones | [1] |

![Brechas notificadas por mes](/ciber2026-brechas-mes.svg)

Octubre y noviembre suman más notificaciones que todo 2025. Tres cautelas son obligadas. Una brecha no equivale siempre a un ataque: incluye errores humanos y otras causas. Un fallo en un solo proveedor puede generar muchas notificaciones. Y los avisos no son personas únicas: alguien puede recibir varios. Diciembre aún no tiene cierre oficial.

## 2. Cronología: de goteo a avalancha

| Cuándo | Entidad | Qué se sabe |
|---|---|---|
| Enero | Endesa | Brecha confirmada con DNI e IBAN. La cifra de 20 millones es del atacante [5] |
| Febrero | Webs institucionales | Campaña DDoS reivindicada por grupos prorrusos [6] |
| Febrero | Hacienda | Un actor afirma tener datos de 47 millones de personas. No acreditado [5] |
| Marzo | Puerto de Vigo | Ransomware y desconexión de sistemas [5] |
| Abril | Basic-Fit, Inditex | Accesos no autorizados reconocidos [5] |
| Julio | Universidad de Alicante | Servicios interrumpidos; sin fuga, según la universidad [5] |
| Septiembre | Renfe y Adif | Acceso a webs y nube bajo investigación [5] |
| Octubre | Servicio Extremeño de Salud | Acceso a información clínica [7] |
| Noviembre | Sanitas, Redsys | Datos de clientes; unas 500.000 tarjetas potencialmente comprometidas [5] |
| Diciembre | HM Hospitales, SEUR, Aena, Renfe, Agencia Tributaria, LaLiga, DGT, Red.es, Cajamar, entre otros | Alcances muy desiguales y varios aún en investigación [8] |

La lista es una selección. Que dos incidentes coincidan en el calendario no prueba que tengan el mismo autor: a día de hoy **no se ha acreditado una autoría única ni una conexión directa** entre los casos de diciembre [9].

## 3. Por qué ha crecido

1. **Automatización ofensiva.** La AEPD apunta a la mayor capacidad y rapidez de los ataques, debida en parte al uso malicioso de la IA [10].
2. **Superficie expuesta.** Webs, aplicaciones, formularios y portales de terceros acumulan fallos sin corregir.
3. **Cadena de suministro.** El proveedor pequeño es la puerta del cliente grande. En el observatorio de aesYc, una de cada cinco fichas tiene origen en terceros [11].
4. **Credenciales robadas.** Una contraseña capturada por *malware* basta, como en el caso reconocido por la Universidad de Córdoba [8].
5. **Geopolítica.** El apoyo a Ucrania y la pertenencia a la OTAN sitúan a España en la diana del hacktivismo prorruso [12].
6. **Efecto visibilidad.** Se notifica y se publica más. Parte del salto puede ser detección, no solo agresión.

## 4. Quién ataca, cómo y para qué

| Actor | Objetivo | Método habitual | Motor | Daño típico |
|---|---|---|---|---|
| Bandas criminales | Empresas y administraciones con datos | Explotación de fallos, robo de credenciales, *ransomware* | Dinero | Fuga, extorsión, fraude |
| Hacktivistas | Webs visibles | DDoS | Ideología, propaganda | Caídas temporales |
| Actores ligados a Estados | Instituciones, defensa, infraestructuras | Intrusión persistente | Inteligencia, presión | Espionaje, preposicionamiento |
| Internos y errores | La propia organización | Accesos indebidos, envíos erróneos | Variado o ninguno | Exposición de datos |

El informe de ENISA sobre 2025 ayuda a ordenar la escena europea: analizó 8.257 incidentes; las operaciones ideológicas fueron el 57,3 %, la actividad con fin económico el 29,3 % y el ciberespionaje estatal el 5,9 % [13]. El DDoS fue el tipo más frecuente (51,3 %), pero la agencia considera la actividad económica, con el *ransomware* a la cabeza, la de mayor impacto a corto plazo [13]. **Lo más ruidoso no es lo más dañino.**

En el caso español, el director de INCIBE atribuye la oleada reciente a bandas criminales organizadas que usan IA para localizar brechas [14]. Es una valoración autorizada, no una sentencia: las investigaciones siguen abiertas. Para el marco europeo de disuasión y atribución, puede leerse [La OTAN y el umbral híbrido: detectar no es decidir](/posts/otan-umbral-hibrido-detectar-no-es-decidir/).

### Ciberterrorismo: usar la palabra con precisión

No toda intrusión es ciberterrorismo. El término debería reservarse a acciones con finalidad política o ideológica que buscan intimidar, coaccionar o alterar gravemente servicios esenciales, y su calificación penal corresponde a los tribunales. En noviembre, la Policía Nacional detuvo en Burgos al presunto instigador en España de NoName057(16), grupo prorruso al que la investigación atribuye 447 ciberataques en el país desde 2024 [15]. Es un dato relevante y, a la vez, distinto del robo masivo de datos de diciembre: mezclar ambos fenómenos solo sirve al relato de quien quiere parecer más poderoso de lo que es.

## 5. La IA: acelerador, no mago

La IA no ha inventado la intrusión; ha abaratado su escala. Permite revisar miles de sistemas en busca de fallos, redactar *phishing* convincente y encadenar tareas con poca supervisión humana. La AEPD informó en septiembre de una primera brecha presuntamente causada por un agente de IA [16].

El mismo instrumento sirve para defender: detectar anomalías, priorizar parches o revisar código. La diferencia está en quién lo integra antes. El atacante necesita acertar una vez; el defensor debe gobernar inventario, permisos, registros y proveedores todos los días.

![Cadena típica de una brecha](/ciber2026-cadena.svg)

## 6. Impacto: empresas, Gobierno y ciudadanos

**Grandes empresas.** El coste no acaba al cerrar la brecha: notificación, soporte a clientes, sustitución de tarjetas, litigios, sanciones y pérdida de confianza. La comunicación tardía agrava el daño; en el caso de Redsys, el anuncio llegó dos semanas después de la detección y la OCU pidió a la AEPD que lo investigue [9].

**Gobierno y administración.** La interrupción de servicios como los de la DGT convierte un problema técnico en un problema ciudadano. Además, España no ha transpuesto la directiva NIS2, cuyo plazo venció en octubre de 2024, y la Comisión Europea la ha llevado al Tribunal de Justicia de la UE [11]. El anteproyecto de Ley de Coordinación y Gobernanza de la Ciberseguridad, aprobado en enero de 2025, no llegó a las Cortes, y el Centro Nacional de Ciberseguridad que preveía sigue sin existir [17]. No puede afirmarse que la ley hubiera evitado estos ataques; sí que habría reforzado obligaciones de alerta temprana y control de proveedores.

**Ciudadanos.** Son el eslabón que paga en tiempo, ansiedad y riesgo de fraude. Un DNI, un teléfono y el nombre de tu aseguradora permiten una estafa muy creíble meses después. La contraseña se cambia; la fecha de nacimiento, no. La pregunta por el coste social de la ciberamenaza tiene su propio hilo en [¿Quién paga el riesgo digital?](/posts/quien-paga-riesgo-digital-oeip/).

## 7. Ganadores y perdedores

| Ganan | Por qué | Pierden | Por qué |
|---|---|---|---|
| Redes criminales | Datos frescos y combinables | Ciudadanos | Fraude y suplantación |
| Industria de ciberseguridad | Más presupuesto y demanda | Pymes proveedoras | Exigencias que no pueden costear |
| Propagandistas | Amplificación de cada reivindicación | Administración | Confianza erosionada |
| Organizaciones preparadas | La resiliencia se vuelve ventaja | Quien guardó datos de más | Más daño, más responsabilidad |

Ganar aquí no significa vencer: es una lectura analítica de incentivos, no un reparto de culpas.

## 8. Qué puede traer 2027

**Calendario conocido.** Desde septiembre de 2026 los fabricantes ya deben notificar vulnerabilidades explotadas bajo el Reglamento de Ciberresiliencia, y sus obligaciones principales se aplicarán el 11 de diciembre de 2027 [18]. El 2 de diciembre de 2027 llegan las reglas del Reglamento de IA para varias áreas de alto riesgo [18].

**Escenarios (juicio propio, no predicción):**

| Escenario | Señales | Probabilidad estimada |
|---|---|---|
| Presión sostenida: más fraude dirigido con los datos ya filtrados | Campañas de suplantación, reventa de bases | Alta |
| Corrección: ley NIS2, control de proveedores, doble factor generalizado | Trámite parlamentario, presupuesto ejecutado | Media |
| Salto de gravedad: afectación seria a un servicio esencial | *Ransomware* en sanidad, agua, energía o transporte | Baja-media |

A esto se suman la suplantación con voz y vídeo sintéticos, los agentes de IA con demasiados permisos y el inicio serio de la migración a criptografía poscuántica. Para separar dato, estimación y atribución conviene revisar [Medir no es estimar: abre OEIP](/posts/medir-no-es-estimar-oeip/).

## 9. Qué hacer

**Ciudadanos**

- Contraseñas únicas con gestor y doble factor; mejor llaves de acceso (*passkeys*).
- Desconfiar de urgencias, aunque el interlocutor conozca tus datos. Colgar y llamar al número oficial.
- Revisar movimientos y pedir tarjeta nueva si tu banco o comercio avisa.
- Consultar el 017 de INCIBE y denunciar.

**Empresas y administraciones**

- Inventario de activos expuestos y parcheo priorizado por explotación real.
- Doble factor resistente al *phishing* y mínimo privilegio, también para agentes de IA.
- Exigir garantías y notificación a proveedores.
- Minimizar datos: lo que no se guarda no se roba.
- Copias aisladas y probadas; simulacros; plan de 72 horas.
- Dirección implicada, como pidió la AEPD en sus ocho medidas [11].

**Gobierno (propuestas)**

- Transponer NIS2 y poner en marcha el centro nacional.
- Publicar ejecución presupuestaria y lecciones de cada gran incidente.
- Apoyar a pymes y ayuntamientos con servicios compartidos.

## 10. Cinco preguntas que merecen seguimiento

1. ¿Cuántos casos de diciembre comparten técnica, proveedor o autor?
2. ¿Cuántas personas únicas están afectadas?
3. ¿Qué datos se guardaban sin necesidad?
4. ¿Se ejecuta lo presupuestado en ciberdefensa?
5. ¿Quién responde cuando falla un proveedor?

## Conclusión

La lección geopolítica de 2026 es que la soberanía también se juega en un formulario web mal protegido. España no necesita alarmismo ni triunfalismo, sino separar lo confirmado de lo alegado, medir mejor y corregir antes. En 2027 la pregunta no será si habrá ataques, sino cuánto daño dejaremos que hagan.

## Glosario

| Término | Significado |
|---|---|
| Agente de IA | Sistema que ejecuta tareas encadenadas con autonomía |
| Brecha de datos | Pérdida, acceso o difusión indebida de datos personales |
| DDoS | Saturación de un servicio con tráfico desde muchos equipos |
| Hacktivismo | Ataques informáticos con motivación ideológica |
| *Infostealer* | *Malware* que roba contraseñas y sesiones |
| NIS2 | Directiva europea de ciberseguridad para sectores esenciales e importantes |
| *Passkey* | Acceso sin contraseña, resistente al *phishing* |
| *Phishing* | Engaño para obtener datos o dinero |
| Poscuántica | Cifrado pensado para resistir a ordenadores cuánticos |
| *Ransomware* | *Malware* que cifra o roba datos para extorsionar |
| Resiliencia | Capacidad de resistir, responder y recuperarse |

## Referencias

1. AEPD. [Informe de brechas, noviembre 2026](https://www.aepd.es/documento/informe-brechas-noviembre-2026.pdf).
2. AEPD. [Balance de brechas 2025](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-recibio-en-2025-mas-2.700-notificaciones-brechas).
3. AEPD. [Nota del 15-12-2026](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-recuerda-necesidad-reforzar-medidas-seguridad-ante-incremento-brechas-datos-personales).
4. INCIBE. [Balance 2025](https://www.incibe.es/incibe/sala-de-prensa/incibe-detecto-mas-de-122000-incidentes-de-ciberseguridad-en-2025).
5. ChannelPartner. [Principales ciberataques en España en 2026](https://www.channelpartner.es/seguridad/principales-ciberataques-en-espana-en-2026/).
6. ZeroFox. [DDoS contra webs del Gobierno español](https://www.zerofox.com/intelligence/flash-report-ddos-attacks-target-spanish-government-websites/).
7. FM Cybersecurity. [Ataques en España](https://fmcybersecurity.com/en/insights/attacks/spain/).
8. Andalucía Información. [Caso a caso](https://www.andaluciainformacion.es/espana/ciberataques-espana-dgt-hacienda-universidad-cordoba-ia/202612240921463574526.html).
9. Roberto Izquierdo. [Qué hay detrás de la ola](https://robertoizquierdo.com/que-hay-detras-ola-ciberataques-espana/).
10. Público. [España triplica las brechas](https://www.publico.es/ciencias/tecnologia/espana-triplica-brechas-datos-personales-2026-ciberataques-cada-vez-sofisticados.html).
11. aesYc. [Observatorio de la oleada](https://aesyc.com/oleada-ciberataques-espana-consejo/).
12. El Correo Gallego. [España y el hacktivismo](https://www.elcorreogallego.es/espana/2026/12/16/espana-septimo-pais-ue-atacado-hackers-apoyo-ucrania-137538264.html).
13. ENISA. [Threat Landscape 2026](https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Threat%20Landscape%202026_Final.pdf).
14. Diario de León. [Declaraciones del director de INCIBE](https://www.diariodeleon.es/leon/261222/2106883/incibe-atribuye-bandas-criminales-ia-intensa-oleada-ciberataques.html).
15. Moncloa.com. [Detención en Burgos](https://www.moncloa.com/2026/11/20/policia-nacional-noname057-ciberterrorismo-burgos-3471612/).
16. Cybersecurity News. [España bajo una oleada](https://cybersecuritynews.es/oleada-ciberataques-espana-2026/).
17. elDiario.es. [El escudo digital](https://www.eldiario.es/tecnologia/ola-ciberataques-desborda-escudo-digital-gobierno_1_13757653.html).
18. Brandefense. [Calendario de cumplimiento 2026-2027](https://brandefense.io/security-news/cyber-compliance-calendar-2026-2027/).

**Sigue leyendo:** [Ciberseguridad en España 2026: ¿estamos preparados?](/posts/ciberseguridad-espana-2026-percepcion-preparacion/) · [¿Quién paga el riesgo digital?](/posts/quien-paga-riesgo-digital-oeip/) · [Medir no es estimar: abre OEIP](/posts/medir-no-es-estimar-oeip/)

*Nota metodológica: cierre de datos a 27 de diciembre de 2026. Las cifras atribuidas a atacantes se señalan como tales. Los incidentes recientes pueden cambiar de alcance conforme avancen las investigaciones.*

*Nota de elaboración:* he preparado este análisis con asistencia de IA generativa para documentación, estructura, contraste de fuentes y redacción. La selección de fuentes, la verificación de las cifras y las conclusiones son responsabilidad del autor, **M. Castillo**. Las cifras atribuidas a atacantes se señalan como tales y los escenarios de 2027 son valoración propia, no predicción. — **@pruebapublica** · analisis.pruebapublica.com

import type { ApunteUnidad } from './tipos';

const VEGA = 'Dr. De la Vega';

/*
 * Síndromes motores — apunte para el oral.
 * Base: apunte de Ortega («Síndrome piramidal» pp. 489–492, «Síndrome extrapiramidal» pp. 493–496,
 * «Síndrome de la segunda neurona motora» pp. 507–509, «Taxia» p. 488) y clases de Ortega
 * (Síndromes del SN 1–4 y reunión del 24/10), con Merlín («Semiología del sistema nervioso»).
 */
export const apunte: ApunteUnidad = {
  unidad: 'neuro-sindromes',
  intro: {
    titulo: 'Los cuatro síndromes motores en un cuadro',
    bloques: [
      {
        t: 'cuadro',
        head: ['', 'Piramidal (1.ª)', '2.ª motoneurona', 'Extrapiramidal (Parkinson)', 'Cerebeloso'],
        filas: [
          ['**Fuerza**', 'Paresia / plejía', 'Paresia / plejía', 'Conservada (bradicinesia)', 'Conservada'],
          ['**Tono**', '**Espasticidad** (navaja)', '**Hipotonía**', '**Rigidez** (rueda dentada)', '**Hipotonía**'],
          ['**Trofismo**', 'Conservado (desuso)', '**Atrofia**, **fasciculaciones**', 'Conservado', 'Conservado'],
          ['**Reflejos**', '**Hiperreflexia**, clonus', '**Arreflexia**', 'Normales', 'Normales o pendulares'],
          ['**Babinski**', '**Sí**', 'No', 'No', 'No'],
          ['**Movimientos**', 'Sincinesias', 'Fasciculaciones', '**Temblor de reposo**', '**Temblor intencional**, dismetría'],
          ['**Marcha**', 'En guadaña', 'Steppage', 'Pequeños pasos', 'De ebrio'],
        ],
      },
    ],
  },
  temas: [
    {
      tema: 'sx-piramidal',
      grupo: 'Síndromes motores',
      titulo: 'Síndrome piramidal (primera motoneurona)',
      porque: [
        'La vía piramidal **manda** el movimiento voluntario y **frena** los reflejos. Al lesionarse se pierde la fuerza y se **liberan** los reflejos: hiperreflexia, clonus, Babinski y espasticidad.',
        'La vía **se cruza en el bulbo**: una lesión **arriba** del cruce da hemiplejía **contralateral**. En el **tronco** se lesiona además el núcleo de un par del **mismo lado**: hemiplejía **alterna**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Síndrome ocasionado por toda lesión del **haz piramidal** (corticoespinal y corticonuclear) **en cualquier punto de su recorrido**, desde la corteza motora hasta el asta anterior. Se lo llama «de primera motoneurona», aunque Argente aclara que el nombre no es del todo correcto.' },
        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Causas (Argente, cuadro 66-3-1)', items: ['**Vasculares** (las más frecuentes): **ACV isquémico** —trombosis aterosclerótica o **embolia** desde el corazón (estenosis mitral, **fibrilación auricular**, endocarditis, infarto con acinesia)— y **hemorragia** cerebral.', '**Tumores**, **traumatismos** de cráneo o médula, infecciones (abscesos, encefalitis), **desmielinizantes** (esclerosis múltiple).', 'Congénitas: parálisis cerebral infantil.', 'Las parálisis **histéricas** no tienen los signos orgánicos (Babinski, hiperreflexia).'] },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Por qué da lo que da', items: ['La vía piramidal **manda** el movimiento voluntario y **frena** los reflejos medulares. Al lesionarse se pierde la fuerza (signos **negativos**) y se **liberan** los reflejos (signos **positivos**: hiperreflexia, clonus, Babinski, espasticidad).', 'La vía **se cruza en el bulbo** (decusación de las pirámides): una lesión **por encima** da hemiplejía **contralateral**. En el **tronco** se lesiona además el nervio craneal del **mismo lado**: hemiplejía **alterna**.', 'El **facial superior** recibe fibras de **ambos** hemisferios: por eso en la lesión piramidal solo se paraliza la **mitad inferior** de la cara (parálisis facial **central**).'] },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Signos negativos y positivos (Argente, cuadro 66-3-2)', head: ['Negativos (déficit)', 'Positivos (liberación)'], filas: [['**Debilidad**: paresia o plejía (lo más importante y lo que motiva la consulta)', '**Espasticidad** (hipertonía en **navaja**)'], ['**Arreflexia superficial**: cutaneoabdominales y cremasteriano abolidos', '**Hiperreflexia** osteotendinosa, reflejos policinéticos y **clonus** (pie, rótula)'], ['Pérdida de la destreza', '**Babinski** (y sucedáneos: Oppenheim, Gordon, Schäffer)'], ['Atrofia **leve y tardía**, por desuso', '**Sincinesias**']] },
        { t: 'paso', titulo: 'Según dónde: tipos de parálisis', text: '**Hemiplejía** (un hemicuerpo, faciobraquiocrural) · **paraplejía** (ambos miembros inferiores: lesión **medular** bilateral, con trastornos **esfinterianos**) · **cuadriplejía** (lesión **cervical**: vigilar la respiración) · **monoplejía** (lesión cortical focal).' },
        { t: 'sec', n: 5, titulo: 'Examen: las tres hemiplejías' },
        { t: 'cuadro', head: ['Etapa', 'Qué encuentro (Argente)'], filas: [['**En coma**', 'Mejilla que se infla al espirar (**fumador de pipa**); cabeza y ojos **desviados hacia la lesión** (mira su lesión); **Foix**: al comprimir el facial solo se contrae la hemicara sana; miembros del lado paralizado **caen** como masa inerte; Babinski'], ['**Fláccida** (inicial)', 'Hemiplejía faciobraquiocrural con **hipotonía**; **facial inferior** paralizado; no puede cerrar solo ese ojo (**Revilliod**); cutaneoabdominales y osteotendinosos **abolidos**; **Babinski** presente'], ['**Espástica** (semanas después)', '**Hipertonía**; miembro superior en **flexión** (pulgar aprisionado), inferior en **extensión** con el pie en rotación interna; **marcha en guadaña** (de Todd, helicópoda); **hiperreflexia**, **clonus**, Babinski; sincinesias; atrofia tardía']] },
        { t: 'sec', n: 6, titulo: 'Topografía: dónde está la lesión' },
        { t: 'cuadro', titulo: 'Hemiplejías directas (todo del mismo lado; lesión hemisférica)', head: ['Sitio', 'Cómo se reconoce'], filas: [['**Cortical**', 'A menudo **monoplejía**; puede haber convulsiones (jacksonianas), afasia si es el hemisferio dominante'], ['Subcortical', 'Como la cortical, **sin convulsiones**'], ['**Capsular** (la **más frecuente**)', 'Las fibras están juntas: hemiplejía **completa y proporcionada**'], ['**Talámica** (Déjerine-Roussy)', 'Hemiplejía transitoria con **dolor talámico** intenso, hemianestesia, coreoatetosis']] },
        { t: 'cuadro', titulo: 'Hemiplejías alternas (Argente, cuadro 66-3-3): par craneal del lado de la lesión + hemiplejía del lado opuesto', head: ['Nivel', 'Síndrome', 'Par afectado (homolateral)'], filas: [['**Mesencéfalo** (pedúnculo)', '**Weber**', '**III par** (ptosis, ojo afuera, midriasis)'], ['**Protuberancia**', '**Millard-Gubler**', '**VII** (facial **periférico**) ± VI'], ['**Bulbo**', 'Bulbar anterior, Avellis, Jackson', '**XII** (lengua), IX–X']] },
        { t: 'ojo', text: 'Ortega: «Si yo le pregunto el examen físico de un paciente con síndrome piramidal, me tienen que decir todo eso», y la **hemiplejía alterna** (lesión en el tronco) «es pregunta de examen».' },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios', text: 'La **TC** de cerebro sin contraste en la urgencia (diferencia **isquemia de hemorragia**); **RM** para tronco, médula y desmielinizantes; estudio de la fuente embólica (ECG, ecocardiograma, Doppler de vasos de cuello).' },
        { t: 'sec', n: 9 },
        { t: 'final', docente: VEGA, q: 'Síndrome piramidal.', a: 'Lesión de la **primera motoneurona** (ACV, tumor, trauma). **Paresia o plejía contralateral**, **espasticidad** (signo de la **navaja**; fláccida al inicio), **hiperreflexia** con **clonus**, **abolición de cutaneoabdominales y cremasteriano**, **Babinski**, sincinesias, sin atrofia (salvo por desuso). Hemiplejía: brazo en flexión, pierna en extensión, **marcha en guadaña**, **parálisis facial central**. **Directa** (hemisférica) vs **alterna** (par craneal homolateral + hemiplejía contralateral: tronco — **Weber**, **Millard-Gubler**). Comparar con la **segunda motoneurona** (flaccidez, arreflexia, atrofia, fasciculaciones).' },
      ],
      oral: '«El síndrome piramidal es la lesión de la primera motoneurona en cualquier punto de su recorrido, sobre todo por ACV, tumores o traumatismos. Se caracteriza por paresia o plejía contralateral, espasticidad con signo de la navaja —al principio es fláccida—, hiperreflexia profunda con clonus, abolición de los reflejos cutaneoabdominales y cremasteriano, signo de Babinski y sincinesias, sin atrofia salvo por desuso. La hemiplejía espástica tiene el brazo en flexión, la pierna en extensión, marcha en guadaña y parálisis facial central. Si es directa, la lesión es hemisférica; si es alterna —un par craneal del mismo lado y hemiplejía del lado opuesto, como el síndrome de Weber o el de Millard-Gubler— la lesión está en el tronco encefálico.»',
      repreguntas: [
        { q: '¿Por qué la hemiplejía es contralateral?', a: 'Porque la vía piramidal se cruza en el bulbo (decusación).' },
        { q: '¿Qué es una hemiplejía alterna?', a: 'Par craneal homolateral + hemiplejía contralateral: lesión del tronco (Weber, Millard-Gubler).' },
        { q: '¿Cómo es el tono al principio de un ACV?', a: 'Fláccido; después se vuelve espástico.' },
      ],
      practica: {
        choice: [
          { q: 'Signo de primera motoneurona:', opciones: ['Fasciculaciones', 'Babinski', 'Atrofia precoz', 'Arreflexia'], ok: 1, por: 'Los otros son de segunda motoneurona.' },
          { q: 'Hemiplejía alterna:', opciones: ['Lesión cortical', 'Par craneal homolateral + hemiplejía contralateral: tronco', 'Lesión medular', 'Lesión periférica'], ok: 1, por: 'Weber (III), Millard-Gubler (VI-VII).' },
          { q: 'Espasticidad piramidal:', opciones: ['En rueda dentada', 'En navaja', 'Plástica', 'Ausente'], ok: 1, por: 'La rueda dentada es extrapiramidal (Parkinson).' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 489–492 · Clase de Ortega, reunión del 24/10 (13:57, 33:12) · Argente-Álvarez, cap. 66-3 (cuadros 66-3-1 a 66-3-3).',
    },
    {
      tema: 'segunda-motoneurona',
      grupo: 'Síndromes motores',
      titulo: 'Síndrome de segunda motoneurona',
      porque: [
        'La 2.ª motoneurona es **la última vía** hacia el músculo y parte del **arco reflejo**. Si se lesiona, el músculo queda **sin orden, sin tono y sin trofismo**: la «**triple A**».',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Conjunto de signos y síntomas por la lesión de la **segunda neurona motora** (Argente): **nuclear**, si asienta en el núcleo de origen (asta anterior de la médula o núcleos motores del tronco), o **infranuclear**, si asienta en su trayecto (raíz, plexo, nervio periférico) hasta el músculo.' },
        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas según el nivel (Argente)', head: ['Nivel', 'Causas'], filas: [['**Asta anterior** (medular)', '**Poliomielitis**, **ELA** (mezcla 1.ª y 2.ª), mielitis transversa, hematomielia, traumatismos y compresiones medulares'], ['**Raíz**', 'Hernias de disco, mal de Pott, tumores, radiculitis'], ['**Nervio**', '**Polineuropatías**: **diabetes**, **alcohol**, plomo (saturnismo); **Guillain-Barré**; traumatismos y compresiones'], ['Unión neuromuscular', 'Botulismo (Argente lo cita junto al Guillain-Barré por su gravedad)']] },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Por qué da lo que da', text: 'La 2.ª motoneurona es **la vía final común** hacia el músculo y la **rama eferente del arco reflejo**. Si se lesiona, el músculo queda **sin orden, sin tono y sin trofismo**: la «**triple A**» (atonía, arreflexia, atrofia). La neurona enferma del asta anterior **descarga sola**: fasciculaciones.' },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Primera vs segunda motoneurona (Argente, cuadro 66-4-1)', head: ['', '1.ª (piramidal)', '2.ª motoneurona'], filas: [['Parálisis', '**De muchos músculos** (por movimientos)', 'Puede afectar **músculos aislados**'], ['Tono', '**Espasticidad**', '**Hipotonía** (fláccida)'], ['Trofismo', 'Sin atrofia (solo por desuso)', '**Atrofia**'], ['Reflejos profundos', '**Hiperreflexia**', '**Arreflexia** o hiporreflexia'], ['Cutaneoabdominales', 'Abolidos', 'Normales'], ['**Babinski**', '**Sí**', '**No**'], ['Sincinesias', 'Sí', 'No'], ['**Fasciculaciones**', 'No', '**Sí** (asta anterior)']] },
        { t: 'sec', n: 5, titulo: 'Formas de presentación (Argente)' },
        { t: 'paso', titulo: 'Cómo se presenta', text: 'Una **hemiplejía** de 2.ª neurona es casi inexistente. Se presenta como: **paraplejía fláccida** —**medular** (con nivel sensitivo y trastornos **esfinterianos**; poliomielitis, mielitis, trauma) o **neurítica** (con **parestesias**, dolor a la presión de nervios y músculos, **sin** trastornos esfinterianos; Guillain-Barré, polineuropatías)—, **monoplejía** (raíz o plexo), **polineuropatía** (distal, «en guante y en media») o **parálisis de un nervio aislado** (radial: mano caída; ciático poplíteo externo: **steppage**).' },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios', text: '**Electromiograma** y velocidad de conducción (distingue neurona, nervio y músculo), RM de columna en las compresiones, **punción lumbar** en el Guillain-Barré (disociación albuminocitológica).' },
        { t: 'sec', n: 9 },
        { t: 'clave', titulo: 'Lo que tengo que decir', items: ['Parálisis **fláccida** en el territorio afectado.', '**Atonía, arreflexia y atrofia** (triple A).', '**Fasciculaciones** (lesión del asta anterior).', '**Sin Babinski**.'] },
      ],
      oral: '«El síndrome de la segunda motoneurona es la lesión de la neurona del asta anterior, de los núcleos de los pares craneales, de la raíz o del nervio. Produce una parálisis fláccida en el territorio afectado con la triple A: atonía, arreflexia y atrofia, más fasciculaciones, y sin signo de Babinski. Se ve en la poliomielitis, la ELA, las radiculopatías, las polineuropatías y el Guillain-Barré. Se diferencia del piramidal, que tiene espasticidad, hiperreflexia, Babinski y no tiene atrofia.»',
      repreguntas: [{ q: '¿Qué es la triple A?', a: 'Atonía, arreflexia y atrofia: segunda motoneurona.' }],
      practica: {
        choice: [
          { q: 'Segunda motoneurona:', opciones: ['Espasticidad e hiperreflexia', 'Atonía, arreflexia, atrofia y fasciculaciones', 'Babinski', 'Clonus'], ok: 1, por: 'Triple A; sin Babinski.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 507–509 · Argente-Álvarez, cap. 66-4 (cuadro 66-4-1).',
    },
    {
      tema: 'parkinson',
      grupo: 'Síndromes extrapiramidal y cerebeloso',
      titulo: 'Síndrome extrapiramidal: Parkinson y movimientos anormales',
      porque: [
        'En la **sustancia negra** mueren las neuronas que fabrican **dopamina**; en los núcleos de la base predomina la **acetilcolina**. Resultado: movimientos **lentos y pobres** (hipocinesia), **rigidez** y **temblor**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Síndrome extrapiramidal**: signos y síntomas por el compromiso de los **ganglios basales** (caudado, putamen, globo pálido, núcleo subtalámico, **sustancia negra**) y sus conexiones. Se expresa por trastornos del **movimiento** (hipocinesias o hipercinesias), del **tono** (rigidez o hipotonía) y de la **postura** (distonía). El modelo es la **enfermedad de Parkinson**: neurodegenerativa, crónica y progresiva, con pérdida de las neuronas dopaminérgicas de la **sustancia negra** (pars compacta) y **cuerpos de Lewy**.' },
        { t: 'paso', titulo: 'Qué hace la vía extrapiramidal (Merlín, Argente)', text: 'Controla los movimientos **automáticos**, instintivos, aprendidos y **asociados** (el balanceo de los brazos al caminar) y, según Argente, **selecciona** los movimientos por ejecutar y suprime los no deseados.' },
        { t: 'sec', n: 2, titulo: 'Causas de parkinsonismo y de movimientos anormales' },
        { t: 'paso', text: '**Enfermedad de Parkinson** (idiopática, la más frecuente) · **fármacos** (antipsicóticos, **metoclopramida**, levodopa en exceso: discinesias) · **vasculares** (ACV) · tóxicos (manganeso, mercurio, metanol) · encefalitis · tumores · traumatismos · hereditarias: **Wilson** (degeneración hepatolenticular), **Huntington**.', titulo: 'Argente, cuadro 66-8-3' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología', items: ['En el **Parkinson** mueren las neuronas que fabrican **dopamina**: **falta dopamina** y **predomina la acetilcolina** en el estriado → aumenta la inhibición del tálamo → movimientos **lentos y pobres**, **rigidez** y **temblor**.', 'Al revés, el **exceso de actividad dopaminérgica** (levodopa) o la lesión del caudado (**Huntington**) o del **subtalámico** (balismo) da movimientos **de más**: hipercinesias.'] },
        { t: 'ojo', text: 'Merlín lo resume así: en las **hipercinesias** (corea de Huntington) hay **más dopamina y menos acetilcolina**; en el **Parkinson**, **poca dopamina y mucha acetilcolina**: de ahí la rigidez. En la misma clase, la **enfermedad de Wilson** aparece como «de los hombres» y definida por un temblor que no cesa: no es así. Es **hereditaria** (autosómica recesiva, ambos sexos), por acumulación de **cobre** en el hígado y los ganglios basales (anillo de **Kayser-Fleischer**), y da temblor de reposo, de actitud o intencional, distonía y hepatopatía (Argente).' },
        { t: 'sec', n: 4 },
        { t: 'clave', titulo: 'Tríada del Parkinson', items: ['**Bradicinesia** (hipocinesia): dificultad para **iniciar** el movimiento, lentitud y pobreza; **hipomimia** (facies inexpresiva, de máscara), **micrografía**, pérdida del **balanceo de los brazos**, freezing.', '**Rigidez** plástica en **rueda dentada**, de predominio en los músculos antigravitatorios y proximales: postura **flexionada** (cabeza y tronco inclinados hacia adelante, codos y rodillas semiflexionados).', '**Temblor de reposo**: lento (~**4–6 por segundo**), fino, **«de contar monedas»**, asimétrico; **desaparece con el movimiento voluntario** y el sueño, aumenta con las emociones.', 'Más: **inestabilidad postural**, marcha a **pequeños pasos** (festinante), **reflejos y fuerza normales**.'] },
        { t: 'paso', titulo: 'No motores', text: '**Hiposmia** (temprana), depresión, constipación, hipotensión ortostática, trastornos del sueño, seborrea, sialorrea.' },
        { t: 'cuadro', titulo: 'Hipercinesias (Argente; clase de Merlín)', head: ['Movimiento', 'Qué es', 'Pensar en'], filas: [['**Temblor**', 'Oscilatorio, **rítmico**, regular en amplitud y frecuencia', 'Ver cuadro de tipos'], ['**Corea**', 'Sacudidas **rápidas, irregulares, sin ritmo**, que **fluyen** de un músculo a otro; desaparece con el sueño, aumenta con el estrés; **marcha danzante**', '**Huntington**, **Sydenham** (fiebre reumática), fármacos'], ['**Hemibalismo**', 'Corea **unilateral, violenta, proximal** (como «lanzar» el miembro)', 'ACV del **núcleo subtalámico** contralateral'], ['**Mioclonías**', 'Contracciones **bruscas y breves** de un segmento; **asterixis** (flapping) = mioclonía negativa', 'Epilepsia; **encefalopatía hepática**, **uremia**'], ['**Tics**', 'Bruscos, **repetitivos**, de grupos musculares fijos; **se suprimen** un rato con la voluntad; desaparecen con el sueño', 'Transitorios (< 1 año, niños) · crónicos · **Gilles de la Tourette** (motores + vocales)'], ['**Distonía**', 'Contracciones **sostenidas**: posturas anómalas o de torsión', 'Fármacos, Wilson, idiopática']] },
        { t: 'sec', n: 5, titulo: 'Examen: cómo busco el temblor' },
        { t: 'cuadro', head: ['Tipo', 'Maniobra (Argente; Merlín)', 'Causas (Argente, cuadro 66-8-1)'], filas: [['**De reposo**', 'Sentado con las **piernas colgando** y el dorso de las manos sobre los muslos', '**Parkinson**, Wilson, mercurio'], ['**De actitud** (postural)', 'Brazos extendidos con los dedos separados (**posición de juramento**), con una **hoja** sobre los dedos; **confrontación de índices** con los brazos en abducción', '**Fisiológico aumentado** (ansiedad, alcohol, abstinencia, café, broncodilatadores, litio), **hipertiroidismo**, **temblor esencial** (familiar), cerebelo'], ['**Intencional**', 'Llevar un vaso a la boca; **índice-nariz** (empeora al acercarse); dibujar una **espiral**', '**Cerebelo** o tronco (esclerosis múltiple), fármacos']] },
        { t: 'procedimiento', titulo: 'Examen del paciente con Parkinson (clase 3 de Merlín, Argente)', pasos: ['**Inspección**: postura **flexionada** —cabeza y tronco hacia adelante, brazos **pegados** al cuerpo, codos y rodillas semiflexionados, muñecas algo extendidas, dedos flexionados en las metacarpofalángicas y extendidos en las interfalángicas—; facies **inexpresiva** («de jugador de póker»), **sialorrea**, temblor de reposo «**de contar monedas**».', '**Tono**: rueda dentada (al extender pasivamente la muñeca la resistencia cede **a escalones**); **caída de la cabeza** en decúbito dorsal: se lentifica o no se produce (los **flexores del cuello** se afectan temprano).', '**Marcha parkinsoniana** (festinante): tronco adelante, **pasos cortos y rápidos**, sin balanceo de los brazos, **le cuesta frenar**; **girar sobre sí mismo** le lleva muchos pasos pequeños (lo normal: uno o dos).', '**Maniobra del empujón** (retropulsión): desde atrás, lo tiro de los hombros hacia atrás; el sano se recupera con uno o dos pasos, el parkinsoniano **se va hacia atrás rígido o cae**.', '**Tapping** (golpeteo rítmico de pulgar contra índice o del pie en el piso): ritmo y fuerza **irregulares**; escritura (**micrografía**) y **espiral**.', 'Reflejo **nasopalpebral** exaltado e inagotable; **fuerza y reflejos osteotendinosos normales**.'] },
        { t: 'ojo', text: 'En la clase de Merlín se dice que el paciente con Parkinson tiene **hiperreflexia** de los osteotendinosos. Argente: los reflejos profundos son **normales**; lo exaltado e inagotable es el **nasopalpebral**. La hiperreflexia es **piramidal**.' },
        { t: 'cuadro', titulo: 'Hipertonía piramidal vs extrapiramidal (Argente, cuadro 66-8-2)', head: ['', 'Piramidal (espasticidad)', 'Extrapiramidal (rigidez)'], filas: [['Tipo', '**En navaja**: cede de golpe', '**Plástica**, en **caño de plomo** o **rueda dentada**: uniforme'], ['Distribución', 'Flexores del brazo, extensores de la pierna', 'Global, antigravitatoria, proximal'], ['Reflejos', '**Hiperreflexia**, Babinski', '**Normales**']] },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Diagnóstico', text: 'El del Parkinson es **clínico** (tríada + respuesta a la levodopa). Anamnesis: **edad de comienzo** (temblor en adulto joven: pensar en **esencial**; un movimiento nuevo en un niño: traumatismo perinatal o hereditario), **fármacos** (antipsicóticos, metoclopramida), antecedentes familiares. Imágenes (RM) para descartar lesiones; cobre y ceruloplasmina si se sospecha **Wilson** (Argente).' },
        { t: 'sec', n: 9 },
        { t: 'ojo', text: 'Ortega: «Siempre pregunto cuál es la **tríada de Parkinson**… no me saben tríadas del Parkinson, es para bochazo», y **qué núcleo de la base** está lesionado (la sustancia negra).' },
      ],
      oral: '«La enfermedad de Parkinson es un síndrome extrapiramidal hipertónico-hipocinético, neurodegenerativo y progresivo, por pérdida de las neuronas dopaminérgicas de la sustancia negra, con cuerpos de Lewy. Su tríada es bradicinesia —lentitud, dificultad para iniciar el movimiento, hipomimia y micrografía—, rigidez en rueda dentada y temblor de reposo, de 4 a 6 hertz, asimétrico, que desaparece con el sueño. Se agregan inestabilidad postural, marcha a pequeños pasos y facies inexpresiva, y síntomas no motores como hiposmia, depresión, constipación e hipotensión ortostática. La fuerza y los reflejos son normales.»',
      repreguntas: [
        { q: '¿Cuál es la tríada del Parkinson?', a: 'Bradicinesia, rigidez en rueda dentada y temblor de reposo.' },
        { q: '¿Qué estructura se lesiona?', a: 'La sustancia negra (pars compacta): falta dopamina.' },
        { q: '¿Cómo diferenciás el temblor parkinsoniano del cerebeloso?', a: 'Parkinson: de reposo. Cerebeloso: intencional (al moverse).' },
      ],
      practica: {
        choice: [
          { q: 'Tríada del Parkinson:', opciones: ['Ataxia, dismetría, nistagmo', 'Bradicinesia, rigidez en rueda dentada, temblor de reposo', 'Paresia, espasticidad, Babinski', 'Cefalea, vómitos, papiledema'], ok: 1, por: 'Lesión de la sustancia negra.' },
          { q: 'Temblor del Parkinson:', opciones: ['Intencional', 'De reposo', 'Postural fino', 'Aleteo'], ok: 1, por: 'El intencional es cerebeloso.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 493–496 · Clase de Ortega, reunión del 24/10 (1:02:37) · Instituto Merlín, clases grabadas «Síndrome extrapiramidal» 1, 2 y 3 · Argente-Álvarez, cap. 66-8 (cuadros 66-8-1 a 66-8-3).',
    },
    {
      tema: 'sx-cerebeloso',
      grupo: 'Síndromes extrapiramidal y cerebeloso',
      titulo: 'Síndrome cerebeloso',
      porque: [
        'El cerebelo **mide y coordina** el movimiento y regula el tono. Si falla, el movimiento sale **mal medido** (dismetría), **descompuesto** (asinergia) y **temblando al acercarse al objetivo** (temblor intencional), con **hipotonía**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Conjunto de síntomas y signos ocasionados por las enfermedades del **cerebelo o de sus vías** de conexión; aislado o asociado con signos piramidales, sensitivos o de pares craneales (Argente).' },
        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Causas (Argente)', items: ['**Cerebeloso puro**: **tumores**, **hemorragias**, **infartos**, abscesos, cerebelitis infecciosas, traumatismos, atrofias (paraneoplásicas).', '**Asociado** a signos piramidales o extrapiramidales: **esclerosis múltiple**, heredodegenerativas, síndromes del **tronco**, **atrofia cerebelosa alcohólica**.'] },
        { t: 'sec', n: 3, titulo: 'Fisiopatología: qué hace el cerebelo' },
        { t: 'paso', titulo: 'Funciones del cerebelo', text: 'Eumetría, isostenia, sinergia, diadococinesia, regulación del **tono** y del **equilibrio**.' },
        { t: 'paso', titulo: 'Por qué da lo que da', text: 'El cerebelo recibe información propioceptiva (vías espinocerebelosas), vestibular y de la corteza y **corrige** el movimiento en marcha. Si falla, el movimiento sale **mal medido** (dismetría), **descompuesto** (asinergia), **torpe al alternar** (adiadococinesia) y **temblando al llegar** (temblor intencional), con **hipotonía**. Vermis (cerebelo medio) = **equilibrio y tronco**; hemisferios = **coordinación de los miembros del mismo lado**.' },
        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Síntomas (Argente)', items: ['**Vértigo** de tipo **central**: con déficit neurológico, **ataxia** marcada (no camina sin ayuda), **nistagmo que cambia de dirección**, sin acúfenos.', '**Cefalea y vómitos**: por la **hipertensión endocraneana** de las lesiones expansivas de la fosa posterior.', 'Inestabilidad, torpeza, **disartria**.'] },
        { t: 'ojo', text: 'Ortega da como tríada del síndrome cerebeloso: **vértigo de tipo central, cefalea holocraneana y vómitos** (causas frecuentes: hemorragias y tumores). Lo que más marca: **temblor de actitud** e **hipotonía**.' },
        { t: 'sec', n: 5 },
        { t: 'cuadro', titulo: 'Signos', head: ['Signo', 'Qué es', 'Cómo lo busco'], filas: [['**Astasia** y **ataxia** con **Romberg negativo**', 'Oscila de pie y abre la base; **no empeora al cerrar los ojos**; lateropulsión **hacia el lado de la lesión**', 'Bipedestación, Romberg, marcha en tándem'], ['**Marcha de ebrio**', 'Titubeante, en zigzag', 'Marcha'], ['**Dismetría**', 'Se detiene antes (**hipometría**) o se pasa (**hipermetría**)', '**Índice-nariz**, **talón-rodilla**, prensión del vaso'], ['**Asinergia** (descomposición del movimiento)', 'Divide el movimiento en partes', 'Flexión del tronco, inversión del tronco (Babinski)'], ['**Adiadococinesia**', 'No alterna movimientos rápidos', '**Marionetas** (pronosupinación)'], ['**Temblor intencional**', '**< 5 Hz**, aparece **al llegar al objetivo**; nunca de reposo', 'Índice-nariz'], ['**Hipotonía**', 'Reflejos **pendulares**; rebote', '**Stewart-Holmes** (al soltar, se golpea el hombro), pasividad de André-Thomas'], ['**Palabra escandida**', 'Lenta, monótona, explosiva', 'Conversación'], ['**Nistagmo**', 'Inagotable, no mejora al fijar la mirada', 'Seguimiento ocular'], ['**Megalografía**', 'Escritura grande e irregular', 'Escribir']] },
        { t: 'maniobras', ids: ['indice-nariz', 'talon-rodilla'] },
        { t: 'sec', n: 6, titulo: 'Formas clínicas (Argente)' },
        { t: 'cuadro', head: ['Forma', 'Cómo es'], filas: [['**Vermiano** (medio, paleocerebeloso)', '**Bilateral**; predominan los trastornos **estáticos**: ataxia del **tronco**, retropulsión, bipedestación, nistagmo, disartria'], ['**Hemisférico** (lateral, neocerebeloso)', '**Homolateral** a la lesión; predominan los trastornos **cinéticos**: dismetría y temblor de los **miembros**, lateropulsión, hipotonía'], ['**Asociado**', 'Con signos sensitivos, piramidales o de pares: lesión del **tronco**']] },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Diagnóstico', text: '**Clínico**, con las pruebas de arriba. **RM** (la fosa posterior se ve mal en la TC); TC urgente si se sospecha **hemorragia**.' },
      ],
      oral: '«El síndrome cerebeloso es la alteración de las funciones del cerebelo: medir, coordinar y regular el tono y el equilibrio. Se manifiesta por ataxia con Romberg negativo, porque el paciente ya es inestable con los ojos abiertos; dismetría, que busco con índice-nariz y talón-rodilla; adiadococinesia; asinergia; temblor intencional; hipotonía con reflejos pendulares; marcha de ebrio; palabra escandida y nistagmo. Como tríada, Ortega da vértigo central, cefalea holocraneana y vómitos, y sus causas más frecuentes son las hemorragias y los tumores.»',
      repreguntas: [
        { q: '¿Cómo es el Romberg en el cerebeloso?', a: 'Negativo: ya es inestable con los ojos abiertos.' },
        { q: '¿Qué es la dismetría?', a: 'Error en la medida del movimiento: se pasa o no llega (índice-nariz).' },
      ],
      practica: {
        choice: [
          { q: 'Síndrome cerebeloso:', opciones: ['Romberg positivo', 'Dismetría, adiadococinesia, temblor intencional, marcha de ebrio', 'Rueda dentada', 'Babinski'], ok: 1, por: 'Romberg negativo.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, p. 488 · Clases de Ortega, Síndromes del SN 4 (18:21) y reunión del 24/10 · Argente-Álvarez, cap. 66-9.',
    },
  ],
  noOlvidar: [
    { q: 'Piramidal', a: 'Paresia contralateral, navaja, hiperreflexia, clonus, Babinski, sin atrofia.' },
    { q: 'Hemiplejía alterna', a: 'Par homolateral + hemiplejía contralateral = tronco (Weber, Millard-Gubler).' },
    { q: '2.ª motoneurona', a: 'Triple A (atonía, arreflexia, atrofia) + fasciculaciones, sin Babinski.' },
    { q: 'Parkinson', a: 'Tríada: bradicinesia, rigidez en rueda dentada, temblor de reposo. Sustancia negra.' },
    { q: 'Cerebeloso', a: 'Romberg negativo, dismetría, adiadococinesia, temblor intencional, hipotonía, marcha de ebrio.' },
  ],
};

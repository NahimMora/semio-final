import type { ApunteUnidad } from './tipos';

const VEGA = 'Dr. De la Vega';
const ORTEGA = 'Dr. Ortega';

/*
 * Cardiovascular: motivos de consulta — apunte para el oral.
 * Base: apunte de Ortega («Motivos de consulta del aparato cardiovascular» pp. 129–141) y Merlín
 * («Disnea cardíaca», «Dolor cardíaco», «Palpitaciones, síncope y lipotimia» y las dos clases grabadas de motivos
 * de consulta, transcriptas el 03/12), contrastados con Argente cap. 27 y 32.
 */
export const apunte: ApunteUnidad = {
  unidad: 'cardio-mc',
  temas: [
    {
      tema: 'angor',
      grupo: 'Dolor torácico',
      titulo: 'Ángor (angina de pecho)',
      porque: [
        'Hay **isquemia** cuando el miocardio **necesita más oxígeno del que le llega**. Casi siempre por una placa de **aterosclerosis** que estrecha la coronaria: en reposo alcanza, en el **esfuerzo** no.',
        'Por eso el dolor aparece con lo que **aumenta el trabajo del corazón** (esfuerzo, emoción, frío, comidas copiosas) y **cede con el reposo y la nitroglicerina**, que bajan el consumo.',
        'Si la oclusión es **completa y prolongada** (más de 30 minutos), el músculo se necrosa: **infarto**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Dolor torácico por **isquemia miocárdica transitoria**: desequilibrio entre el **aporte** y la **demanda** de oxígeno del miocardio.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Mecanismo', items: ['**Aterosclerosis** coronaria: la placa estrecha la luz; en reposo alcanza y con el **esfuerzo** (más demanda) no.', '**Accidente de placa** (rotura con trombo): angina de **reposo**, inestable o infarto.', '**Espasmo coronario**: angina de **Prinzmetal** (frío, emociones, cocaína).'] },
        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'El dolor anginoso típico',
          head: ['', 'Característica'],
          filas: [
            ['**Localización**', '**Retroesternal**, en un área (no un punto); el paciente apoya el **puño cerrado** en el pecho (**signo de Levine**)'],
            ['**Irradiación**', '**Brazo izquierdo** (borde cubital), cuello, **mandíbula**, hombros, espalda, epigastrio'],
            ['**Carácter**', '**Opresivo**, constrictivo («un peso», «me aprietan»)'],
            ['**Duración**', '**3–10 minutos**; > 30 min (**período de alarma de Gallavardin**) → pensar en **infarto**; segundos → funcional'],
            ['**Desencadenantes**', '**Esfuerzo**, emociones, frío, comidas copiosas'],
            ['**Atenuantes**', '**Reposo** y **nitroglicerina**; **no cambia con la posición ni con la respiración**'],
            ['**Acompañantes**', 'Sudoración, disnea, náuseas y vómitos (cara inferior), palpitaciones, mareo'],
          ],
        },
        { t: 'ojo', text: 'Lo que Merlín dice que **siempre preguntan**: la localización retroesternal es la más común (~70 %), pero en **diabéticos** (neuropatía), **ancianos** y **mujeres** la isquemia puede presentarse **sin dolor típico**, con **disnea** como **equivalente anginoso**; también con irradiación **atípica** (epigastrio, interescapular). Por eso el **infarto indoloro** se ve en diabéticos y ancianos.' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación por el desencadenante (Ortega, Merlín)',
          head: ['Tipo', 'Cómo es'],
          filas: [
            ['**De esfuerzo**', 'La **más frecuente**; a menudo con los **primeros esfuerzos de la mañana** (lavarse los dientes): «angina del despertar» o de primer esfuerzo'],
            ['**De reposo**', 'Sin esfuerzo; traduce **mayor isquemia**; casi siempre por **accidente de placa**'],
            ['**De decúbito** (Vázquez)', 'Un tiempo después de acostarse, lo **despierta**, con **disnea**; mejora **sentado**'],
            ['**Prinzmetal** (variante, paradójica)', 'En **reposo o durante el sueño**, por **espasmo**; el paciente **tolera el esfuerzo**; da falsos negativos en las pruebas de isquemia'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Angina estable, inestable e infarto',
          head: ['', 'Duración', 'Cuándo aparece', 'Nitroglicerina'],
          filas: [
            ['**Estable**', 'Minutos', 'Siempre con el **mismo esfuerzo**: no varía en número, intensidad ni duración en los **últimos 3 meses** (Ortega)', 'Cede'],
            ['**Inestable** (la causa más frecuente de internación)', 'Más larga', '**De reciente comienzo** (< 3 meses), **progresiva** (empeora en los últimos 2 meses, con esfuerzos cada vez menores) o **de reposo**; **emergencia**: puede preceder al infarto', 'Cede parcialmente'],
            ['**Infarto**', '**> 30 min**', 'Con frecuencia en **reposo**; sensación de muerte inminente', '**No cede**'],
          ],
        },
        { t: 'paso', titulo: 'Otras formas', items: ['**Prinzmetal** (variante): en reposo o de noche, por **espasmo coronario**, con esfuerzos bien tolerados.', '**De decúbito** (Vázquez): al acostarse, por más retorno venoso.', 'Hoy se agrupan como **síndrome coronario agudo** con o sin elevación del ST.'] },
        { t: 'sec', n: 7, titulo: 'Diagnóstico diferencial del dolor torácico' },
        {
          t: 'cuadro',
          titulo: 'Diferencial del dolor torácico (Ortega, Argente, Merlín)',
          head: ['Origen', 'Cómo es'],
          filas: [
            ['**Pericarditis**', 'Comienzo **lento y progresivo** (proceso inflamatorio o infeccioso de la hoja parietal); retroesternal, irradia al cuello, hombros y trapecio; **urente o punzante**; **empeora con la inspiración, la tos, el hipo y los movimientos**, **mejora inclinado hacia adelante**; **no cede con nitroglicerina** (sí con antiinflamatorios)'],
            ['**Disección aórtica**', '**Brusco, desgarrante**, muy intenso, **máximo desde el inicio**; retroesternal, **migra** hacia el cuello, la espalda y la región lumbar según hasta dónde llega la disección'],
            ['**Pleural**', '**Puntada de costado**, aumenta con la respiración y la tos'],
            ['**Esofágico** (reflujo, espasmo)', 'Ardor retroesternal, relación con las comidas y el decúbito; el espasmo **puede ceder con nitritos** y confundir'],
          ],
        },
        { t: 'ojo', text: 'Regla que repite Merlín: **todo dolor de pecho lleva un ECG**; lo primero es **descartar el infarto** (y después disección, pericarditis y reflujo).' },
        {
          t: 'cuadro',
          titulo: 'Angina vs infarto (IAM) — pregunta del Dr. De la Vega',
          head: ['', 'Angina de pecho', 'Infarto agudo de miocardio'],
          filas: [
            ['Qué pasa', '**Isquemia transitoria** y reversible', '**Necrosis** por oclusión coronaria prolongada (trombo sobre placa)'],
            ['Duración', '**3–10 min** (estable)', '**> 30 min** (Gallavardin)'],
            ['Desencadenante', '**Esfuerzo**, emoción, frío (estable)', 'A menudo en **reposo**'],
            ['Intensidad / acompañantes', 'Moderada', 'Intensa, **sudoración**, náuseas, vómitos, **sensación de muerte inminente**'],
            ['Reposo y nitroglicerina', '**Ceden**', '**No ceden**'],
            ['ECG', 'Puede ser normal en reposo; **infradesnivel del ST** en la **ergometría** (Argente)', '**Supradesnivel del ST** (oclusión total) y **onda Q** de necrosis (transmural), o sin supradesnivel (subendocárdico) — Ortega'],
            ['Marcadores', 'Normales', '**Troponina** y enzimas cardíacas elevadas (Argente, Merlín)'],
          ],
        },
        { t: 'sec', n: 5, titulo: 'Examen físico del paciente con infarto (Merlín, Ortega)' },
        { t: 'paso', titulo: 'Qué encuentro', items: ['**Facies ansiosa** o angustiada, **pálido**, **sudoroso** (diaforesis fría), **signo de Levine**.', '**Taquicardia** y **taquipnea**; TA **normal, alta o baja** según la causa y la extensión (la hipotensión sugiere falla de bomba).', 'Auscultación: **R1 y R2 hipofonéticos**; **R3 y R4** según la disfunción ventricular; crepitantes si hay congestión.', 'Según la extensión de la necrosis: **insuficiencia ventricular**, **edema agudo de pulmón**, **shock cardiogénico**, **arritmias**; reactantes de fase aguda: **fiebre**, **leucocitosis**, **VSG** acelerada.', 'Laboratorio: **CPK-MB** y **troponinas**. ECG: **supradesnivel del ST** (lesión, oclusión total) o **infradesnivel** (isquemia sin supradesnivel).'] },
        { t: 'final', docente: VEGA, q: 'Diferencia entre angina de pecho e IAM.', a: 'Ambos son cardiopatía isquémica por desequilibrio entre aporte y demanda de O2, casi siempre por **aterosclerosis**. La **angina** es **isquemia transitoria** sin necrosis: dolor retroesternal opresivo de **3–10 min**, con el esfuerzo, que **cede con reposo y nitroglicerina**. El **infarto** es **necrosis** por oclusión prolongada: dolor más intenso, **> 30 min**, a menudo en reposo, con sudoración, vómitos y sensación de muerte, que **no cede** con nitritos; se confirma con el **ECG** (supradesnivel del ST, onda Q) y la **troponina**. La **angina inestable** (de reciente comienzo, progresiva o de reposo) es el puente entre ambas (síndrome coronario agudo).' },
        { t: 'final', docente: ORTEGA, q: 'Ángor: angina de pecho.', a: 'Definición (dolor por **isquemia miocárdica transitoria**), mecanismo (demanda > aporte), características del dolor (**retroesternal, opresivo, Levine, irradiación** a brazo izquierdo, cuello y mandíbula, **3–10 min**, **esfuerzo**, cede con **reposo y nitroglicerina**), tipos (**estable, inestable, Prinzmetal**) y diferencial (pericarditis, disección, pleural).' },
      ],
      oral: '«El ángor o angina de pecho es el dolor torácico por isquemia miocárdica transitoria, cuando la demanda de oxígeno supera al aporte, en general por una placa de aterosclerosis. Es retroesternal, opresivo, el paciente apoya el puño en el pecho —el signo de Levine—, se irradia al brazo izquierdo, cuello y mandíbula, dura de 3 a 10 minutos, lo desencadenan el esfuerzo, las emociones, el frío o las comidas copiosas y cede con el reposo y la nitroglicerina; no cambia con la posición ni con la respiración. Se acompaña de sudoración, disnea o náuseas. La angina estable aparece siempre con el mismo esfuerzo; la inestable es de reciente comienzo, progresiva o de reposo; y si el dolor dura más de 30 minutos y no cede con nitritos hay que pensar en un infarto. Se diferencia del dolor pericárdico, que mejora inclinándose hacia adelante, y de la disección aórtica, desgarrante y migratoria.»',
      repreguntas: [
        { q: '¿Qué es el signo de Levine?', a: 'El paciente señala el dolor apoyando el puño cerrado en el centro del pecho: típico de la angina.' },
        { q: '¿Qué es el período de alarma de Gallavardin?', a: 'Un dolor anginoso que dura más de 30 minutos: hace pensar en necrosis (infarto).' },
        { q: '¿Qué diferencia la angina inestable de la estable?', a: 'La inestable es de reciente comienzo, progresiva o aparece en reposo; la estable no cambia en los últimos tres meses.' },
        { q: '¿Por qué el infarto inferior da náuseas y vómitos?', a: 'Porque la isquemia de la cara diafragmática estimula el vago.' },
      ],
      practica: {
        choice: [
          { q: 'Dolor anginoso que dura > 30 min:', opciones: ['Angina estable', 'Período de alarma de Gallavardin: pensar en infarto', 'Pericarditis', 'Dolor funcional'], ok: 1, por: 'La estable dura 3–10 min.' },
          { q: 'Angina inestable:', opciones: ['Igual esfuerzo hace meses', 'De reciente comienzo, progresiva o de reposo', 'Solo con frío', 'Por espasmo nocturno exclusivo'], ok: 1, por: 'Prinzmetal: espasmo, en reposo o de noche.' },
          { q: 'Dolor que mejora inclinándose hacia adelante:', opciones: ['Angina', 'Pericarditis', 'Disección aórtica', 'IAM'], ok: 1, por: 'Y empeora con la inspiración.' },
          { q: 'Signo de Levine:', opciones: ['Puño cerrado sobre el pecho', 'Dolor a la palpación', 'Dolor que migra', 'Dolor que cede con antiácidos'], ok: 0, por: 'Típico del dolor anginoso.' },
        ],
        desarrollo: [
          { q: 'Describí el dolor anginoso típico.', a: 'Localización, irradiación, carácter, duración, desencadenantes, atenuantes, acompañantes.' },
          { q: 'Diferenciá angina e IAM.', a: 'Isquemia vs necrosis; duración; nitroglicerina; ECG; troponina.' },
          { q: 'Clasificá la cardiopatía isquémica.', a: 'Crónica (estable, silente) y SCA con o sin supradesnivel del ST.' },
          { q: 'Diferencial del dolor torácico.', a: 'Pericarditis, disección, pleural, esofágico.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 132–136 · Instituto Merlín, «Dolor cardíaco», «Cardiopatía isquémica» y clase grabada «Motivos de consulta cardio» 1 · Argente-Álvarez, cap. 27-2 y 32-1.',
    },
    {
      tema: 'mc-cardio',
      grupo: 'Otros motivos de consulta',
      titulo: 'Disnea cardíaca, asma cardíaca, palpitaciones, edema y cianosis',
      porque: [
        'La **disnea cardíaca** es por **congestión pulmonar**: si el ventrículo izquierdo falla, la sangre se acumula en el pulmón y sube la presión capilar. Primero aparece con **esfuerzos cada vez menores**, después al **acostarse** y de noche.',
        'Las **palpitaciones** son la percepción del propio latido: aparecen cuando **cambia bruscamente el ritmo** o cuando el umbral de percepción baja (ansiedad).',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Disnea cardíaca' },
        {
          t: 'cuadro',
          titulo: 'Disnea cardíaca',
          head: ['Forma', 'Qué es'],
          filas: [
            ['**De esfuerzo**', 'La primera manifestación de la insuficiencia izquierda; aparece con **esfuerzos cada vez menores** (clase funcional I a IV)'],
            ['**Ortopnea**', 'Al acostarse; duerme con varias almohadas o sentado'],
            ['**Paroxística nocturna**', 'Lo **despierta**, se sienta o se levanta a «tomar aire»; por reabsorción de los edemas al acostarse'],
            ['**Asma cardíaca**', 'Disnea paroxística nocturna **con sibilancias**, por congestión de la pared bronquial'],
            ['**Edema agudo de pulmón**', 'La forma máxima: disnea de reposo, **crepitantes**, tos con **esputo asalmonado**, sudoración fría'],
          ],
        },
        { t: 'paso', titulo: 'Por qué la paroxística nocturna (así lo pide Merlín)', text: 'En **decúbito** se **reabsorbe el líquido intersticial** (edemas), **aumenta el retorno venoso** y la velocidad de llenado diastólico; el ventrículo izquierdo que falla no lo maneja y el pulmón se congestiona. Es **paroxística** porque aparece de forma **brusca y episódica**, y **nocturna** porque ocurre acostado, durmiendo. Puede terminar en **edema agudo de pulmón**.' },
        {
          t: 'cuadro',
          titulo: 'Disnea cardíaca vs respiratoria — pregunta de examen según Merlín',
          head: ['', 'Cardíaca', 'Respiratoria'],
          filas: [
            ['Cuándo aparece', 'Con el **esfuerzo** y también en **reposo** y **decúbito**', 'Sobre todo con el **esfuerzo**'],
            ['Decúbito', '**No lo tolera** (ortopnea)', 'Puede permanecer acostado aun en grados avanzados'],
            ['Horario', 'Se acentúa en las **últimas horas del día** y de **noche**', 'Más intensa **a la mañana**, después del reposo nocturno (secreciones)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Asma cardíaca vs asma bronquial — pregunta de examen según Merlín',
          head: ['', 'Asma cardíaca', 'Asma bronquial'],
          filas: [
            ['Mecanismo', '**Edema peribronquial** por congestión (IC izquierda)', 'Inflamación y broncoespasmo de la vía aérea'],
            ['Cuándo', 'Desencadenada por el **esfuerzo** o de noche; **precede al edema agudo de pulmón**', 'Alérgenos, frío, infecciones, ejercicio; antecedentes atópicos'],
            ['Auscultación', 'Roncos y sibilancias **más crepitantes en las bases**', 'Sibilancias **sin** crepitantes'],
            ['Otros', 'Ortopnea, cardiopatía conocida, R3', 'Joven, episodios previos, mejora con broncodilatadores'],
          ],
        },
        { t: 'paso', titulo: 'Otras causas de disnea (para el diferencial)', text: '**Cardíacas**; **pulmonares** (asma, EPOC, neumonía, derrame, neumotórax); **neuromusculares** (Guillain-Barré, miastenia gravis); **metabólicas** (anemia, acidosis); **funcional** (ansiedad, pánico).' },
        { t: 'sec', n: 4, titulo: 'Palpitaciones' },
        {
          t: 'paso',
          titulo: 'Palpitaciones',
          text: 'Percepción **consciente y desagradable** de los latidos. Causas **cardíacas** (arritmias, valvulopatías), **psiquiátricas** (ansiedad, pánico), **fármacos** (cafeína, β agonistas, cocaína) y otras (anemia, fiebre, **tirotoxicosis**, embarazo).',
          items: [
            'Preguntar: **cómo son** (rápidas o lentas, **regulares o irregulares**), cómo **empiezan y terminan** (bruscas o graduales), qué las desencadena y qué las acompaña (**síncope**, angina, disnea).',
            'Rápidas e **irregulares**: fibrilación auricular. Rápidas y regulares, de comienzo y fin bruscos: taquicardia paroxística.',
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Causas de palpitaciones (Merlín)',
          head: ['Grupo', 'Causas'],
          filas: [
            ['**Cardíacas**', '**Fibrilación auricular** (la más frecuente), **taquicardia supraventricular**, **extrasístoles** ventriculares y supraventriculares (un «golpe» aislado en el pecho), aleteo auricular, taquicardia ventricular, enfermedad del nódulo sinusal, marcapasos, hipotensión ortostática'],
            ['**Psiquiátricas**', 'Pánico, ansiedad, somatización, depresión'],
            ['**Fármacos y drogas**', '**Supresión de betabloqueantes**, **β agonistas** (salbutamol), nicotina, anfetaminas, **cocaína**, cafeína'],
            ['**Otras**', 'Anemia, fiebre, tirotoxicosis, embarazo, hipoglucemia'],
          ],
        },
        { t: 'ojo', text: 'Por qué importan: la **FA** forma **trombos** en la aurícula → **ACV**; las taquicardias ventriculares pueden llevar a la **muerte súbita**. Si las palpitaciones se acompañan de **síncope**, **angina** o **disnea**, pensar en causa cardíaca.' },
        { t: 'sec', n: 5, titulo: 'Edema circulatorio y cianosis periférica' },
        { t: 'paso', titulo: 'Edema circulatorio y cianosis periférica', items: ['**Edema cardíaco**: de **declive** (tobillos; sacro en cama), **vespertino**, frío, con fóvea; por insuficiencia derecha (↑ presión hidrostática).', '**Cianosis periférica**: por **bajo gasto** (flujo lento): acral, fría, sin lengua, mejora con calor. Detalle en la unidad de signos y síntomas.'] },
      ],
      oral: '«Los motivos de consulta cardiovasculares son el dolor —el ángor—, la disnea, las palpitaciones, el síncope, el edema y la cianosis. La disnea cardíaca se debe a la congestión pulmonar por falla del ventrículo izquierdo: empieza de esfuerzo, ante esfuerzos cada vez menores, después aparece ortopnea y disnea paroxística nocturna, que despierta al paciente y mejora al sentarse; si se acompaña de sibilancias es el asma cardíaca, y la forma extrema es el edema agudo de pulmón, con esputo asalmonado. Las palpitaciones son la percepción consciente de los latidos; interesa si son regulares o irregulares y si empiezan y terminan en forma brusca. El edema cardíaco es de declive y vespertino, y la cianosis de origen cardíaco por bajo gasto es periférica.»',
      repreguntas: [
        { q: '¿Qué es el asma cardíaca?', a: 'Disnea paroxística nocturna con sibilancias por congestión de la pared bronquial en la insuficiencia ventricular izquierda.' },
        { q: '¿Por qué la disnea paroxística aparece de noche?', a: 'Al acostarse se reabsorben los edemas de las piernas, aumenta el retorno venoso y la congestión pulmonar.' },
        { q: '¿Qué palpitaciones sugieren fibrilación auricular?', a: 'Rápidas e irregulares.' },
      ],
      fuentes: 'Apunte de Ortega, pp. 129–131 y 138–139 · Instituto Merlín, «Disnea cardíaca», «Palpitaciones» y clase grabada «Motivos de consulta cardio» 2 · Argente-Álvarez, cap. 27.',
    },
    {
      tema: 'sincope',
      grupo: 'Otros motivos de consulta',
      titulo: 'Síncope',
      porque: [
        'El cerebro necesita un **flujo constante**: si la presión cae unos segundos (cae el gasto o cae la resistencia periférica), hay **hipoperfusión cerebral global** y se pierde la conciencia y el tono postural.',
        'Al caer al piso, la cabeza queda a la altura del corazón y el flujo **se recupera solo**: por eso la recuperación es **espontánea, rápida y completa**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Pérdida **súbita y transitoria** de la conciencia con **pérdida del tono postural** y **recuperación espontánea, rápida y completa**, por **hipoperfusión cerebral global transitoria**. **Lipotimia**: déficit fugaz de la circulación cerebral con pródromos (visión borrosa, sudoración, palidez), con o sin pérdida completa del conocimiento.' },
        { t: 'paso', titulo: 'Lipotimia: lo que agrega Merlín', items: ['Sensación de **mareo** y desvanecimiento **sin pérdida del conocimiento**, breve, con recuperación rápida y completa.', 'Desencadenantes: levantarse de golpe, **ayuno** prolongado, **emociones**, ver **sangre**, **calor**, deshidratación, estar mucho tiempo **de pie**, dolor, miedo, ejercicio intenso.', 'Pródromos: **acúfenos**, **visión borrosa** o puntos brillantes, hormigueo en las manos, **palidez**, **sudoración** fría, piernas flojas, náuseas, dolor abdominal tipo retortijón.'] },
        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Causas',
          head: ['Tipo', 'Mecanismo', 'Pistas'],
          filas: [
            ['**Reflejo** (vasovagal, el más frecuente)', 'Bradicardia + vasodilatación', 'Emoción, dolor, venopunción, estar de pie; **pródromos**; joven'],
            ['**Situacional**', 'Reflejo', 'Tos, micción, defecación, deglución'],
            ['**Seno carotídeo**', 'Reflejo', 'Afeitarse, corbata ajustada, girar el cuello'],
            ['**Ortostático**', 'Hipotensión al pararse', 'Al ponerse de pie; deshidratación, fármacos, neuropatía diabética, Parkinson'],
            ['**Cardíaco**', 'Cae el gasto', '**Con el esfuerzo** (estenosis aórtica, miocardiopatía hipertrófica, estenosis mitral) o **sin pródromos** (arritmias: bradi y taquiarritmias); también infarto y disección aórtica'],
          ],
        },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Mecanismo', text: 'Hipoperfusión **cerebral global** transitoria porque **cae el gasto cardíaco** (arritmias, obstrucción al flujo) o **cae la resistencia vascular** (vasodilatación refleja, ortostatismo). Merlín: la pregunta que más fallan es «¿cuál es la causa del síncope?» → la **hipoperfusión cerebral**.' },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Lo que orienta en el relato (Argente, cap. 32-2)', head: ['Dato', 'Pensar en'], filas: [['**Pródromos neurovegetativos** (náuseas, sudoración, visión borrosa) y un **desencadenante** (emoción, dolor, venopunción, estar de pie mucho tiempo)', '**Vasovagal**'], ['Micción, defecación, tos, deglución', '**Situacional**'], ['Ajustarse la corbata, hiperextender el cuello', '**Seno carotídeo**'], ['Al **ponerse de pie**', '**Ortostático**'], ['**Con el esfuerzo** o **acostado**, súbito; **palpitaciones** previas', '**Cardíaco** obstructivo o **arrítmico**'], ['**Precordialgia** previa', 'Descartar **isquemia**'], ['Recuperación **muy breve y sin cansancio**', 'Arrítmico'], ['**Confusión posictal**', 'Habla a favor de **epilepsia**']] },
        { t: 'paso', titulo: 'Antecedentes que pesan (Argente)', text: 'En los **ancianos** predominan las causas cardíacas y los **fármacos** son una causa muy frecuente. Preguntar por cardiopatía, marcapasos o válvulas, síntomas de **disautonomía** (sudoración, diarrea nocturna, atonía vesical, impotencia), **muerte súbita familiar** y, en la Argentina, procedencia de zona endémica de **Chagas**.' },
        { t: 'sec', n: 5 },
        { t: 'procedimiento', titulo: 'Examen del paciente con síncope (Argente)', pasos: ['**TA y FC acostado y de pie**: buscar **hipotensión ortostática**.', '**Pulso arterial**: el *tardus et parvus* orienta a **estenosis aórtica**.', '**Auscultar los vasos del cuello**, incluidos los vertebrales.', '**Examen cardiovascular completo**: soplos (valvulopatías), signos de insuficiencia cardíaca (R3).', '**Examen neurológico completo**, siempre.', '**Masaje del seno carotídeo** solo si hace falta, **en el hospital**, con monitoreo electrocardiográfico y elementos de reanimación.'] },
        { t: 'sec', n: 6 },
        { t: 'paso', titulo: 'Clasificación y pronóstico (Argente)', items: ['Tres grupos: **cardiogénico**, **no cardiogénico** (reflejo, ortostático, fármacos, neurológico) y **de causa desconocida**.', 'La **cardiopatía estructural** es el factor pronóstico más importante: la mortalidad al año del síncope cardíaco es del **20–33 %**.', 'Variables de mal pronóstico: **edad > 45 años**, **insuficiencia cardíaca**, **arritmias ventriculares** y **ECG anormal**.', 'Buen pronóstico: jóvenes sanos con ECG normal, vasovagal, hipotensión ortostática corregible.'] },
        { t: 'sec', n: 7, titulo: 'Diferencial' },
        {
          t: 'cuadro',
          titulo: 'Síncope vs convulsión',
          head: ['', 'Síncope', 'Convulsión'],
          filas: [
            ['Inicio', 'Con pródromos (vasovagal) o brusco', 'Brusco, a veces aura'],
            ['Durante', 'Flácido, pálido', '**Movimientos tónico-clónicos**, **mordedura de lengua**, incontinencia'],
            ['Después', '**Recuperación rápida y completa**', '**Confusión posictal** prolongada'],
          ],
        },
        { t: 'ojo', text: 'Síncope **con el esfuerzo** o **sin pródromos** obliga a pensar en causa **cardíaca** (estenosis aórtica, arritmias): es el de peor pronóstico.' },
        { t: 'paso', titulo: 'Estudios (Argente)', items: ['Anamnesis, examen y **ECG** dan el diagnóstico en **la mitad** de los casos. El ECG suele ser normal; uno **anormal** (arritmias, bloqueos, secuelas de necrosis) predice síncope cardíaco y mayor mortalidad.', 'En el **joven sin cardiopatía** con un cuadro vasovagal típico alcanza con **ECG y glucemia**.', 'Laboratorio **según la sospecha** (hemograma, glucemia, ionograma, troponina, dímero D); la Rx de tórax no es imprescindible.', '**Ecocardiograma** si se sospecha cardiopatía; masaje del seno carotídeo en el hospital.', 'Si hay riesgo (síncope cardiogénico), **internar**.'] },
        { t: 'maniobras', ids: ['hipotension-ortostatica'] },
      ],
      oral: '«El síncope es la pérdida súbita y transitoria de la conciencia con pérdida del tono postural y recuperación espontánea, rápida y completa, por hipoperfusión cerebral global transitoria. La lipotimia es un déficit fugaz con pródromos, que puede no llegar a la pérdida completa del conocimiento. Las causas son reflejas —el vasovagal, el más frecuente, desencadenado por emociones o dolor, con pródromos; el situacional y el del seno carotídeo—, ortostáticas, al ponerse de pie, y cardíacas: obstructivas, como la estenosis aórtica, típicamente con el esfuerzo, y arrítmicas, sin pródromos, que son las de peor pronóstico. Se diferencia de la convulsión porque en ésta hay movimientos tónico-clónicos, mordedura de lengua y confusión posictal.»',
      repreguntas: [
        { q: '¿Qué diferencia un síncope de una crisis convulsiva?', a: 'La convulsión tiene movimientos tónico-clónicos, mordedura de lengua e incontinencia y confusión posictal; el síncope se recupera rápido y completo.' },
        { q: '¿Qué síncope es de peor pronóstico?', a: 'El cardíaco: con el esfuerzo (estenosis aórtica) o sin pródromos (arritmias).' },
        { q: '¿Qué es el síncope situacional?', a: 'El que aparece con la tos, la micción, la defecación o la deglución.' },
      ],
      fuentes: 'Apunte de Ortega, pp. 139–141 · Instituto Merlín, «Palpitaciones, síncope y lipotimia» y clase grabada «Motivos de consulta cardio» 2 · Argente-Álvarez, cap. 27-4 y 32-2 · Clase de Ortega mc-neu-1 12:08.',
    },
  ],
  noOlvidar: [
    { q: 'Ángor típico', a: 'Retroesternal, opresivo, irradiado a brazo izquierdo y mandíbula, 3–10 min, con el esfuerzo, cede con reposo y nitroglicerina.' },
    { q: 'Signo de Levine', a: 'Puño cerrado sobre el pecho.' },
    { q: 'Gallavardin', a: 'Dolor > 30 min: pensar en infarto.' },
    { q: 'Estable vs inestable', a: 'Estable: igual en 3 meses. Inestable: reciente, progresiva o de reposo.' },
    { q: 'Dolor pericárdico', a: 'Mejora inclinado hacia adelante; empeora con la inspiración.' },
    { q: 'Disnea cardíaca', a: 'De esfuerzo progresiva → ortopnea → paroxística nocturna → edema agudo de pulmón.' },
    { q: 'Asma cardíaca', a: 'Disnea paroxística nocturna con sibilancias.' },
    { q: 'Síncope', a: 'Pérdida súbita y transitoria de conciencia y tono, recuperación espontánea, rápida y completa; hipoperfusión cerebral global.' },
    { q: 'Síncope más frecuente', a: 'Vasovagal (reflejo).' },
    { q: 'Síncope grave', a: 'Con el esfuerzo (estenosis aórtica) o sin pródromos (arritmia).' },
  ],
};

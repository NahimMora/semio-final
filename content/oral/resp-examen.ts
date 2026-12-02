import type { ApunteUnidad } from './tipos';

/*
 * Respiratorio: motivos de consulta y examen físico — apunte para el oral.
 * Reorganizado el 03/12/2026: motivos de consulta en el orden de 9 pasos; examen físico por métodos.
 * Fuentes:
 *  - Argente-Álvarez: cap. 33 (tos pp. 536–538, expectoración pp. 539–540, hemoptisis pp. 540–543) y cap. 35 (examen físico, pp. 554–566). Manda ante contradicciones.
 *  - Instituto Merlín: PDF 4 «Semiología del aparato respiratorio» y las tres clases grabadas «Semiología respiratoria» (transcriptas completas el 03/12).
 *  - Apunte de Ortega: pp. 72–89. Baré-Califano, cap. 3.
 *  - Preguntas reales de finales: Dra. Rocha, Dr. De la Vega, Dr. Ortega.
 */
const ROCHA = 'Dra. Rocha';
const VEGA = 'Dr. De la Vega';
const ORTEGA = 'Dr. Ortega';

export const apunte: ApunteUnidad = {
  unidad: 'resp-examen',
  temas: [
    {
      tema: 'mc-resp',
      grupo: 'Motivos de consulta respiratorios',
      titulo: 'Motivos de consulta respiratorios: tos y expectoración',
      porque: [
        'La **tos** es un **reflejo de defensa**: receptores (nariz, faringe, laringe, tráquea, bronquios, pleura, pericardio, diafragma, esófago y estómago) → vías aferentes **V, IX y X** → **centro tusígeno bulbar** → eferencia por el **recurrente** (cierre de la glotis) y los nervios espinales (músculos torácicos y abdominales).',
        'El **parénquima pulmonar no produce tos ni dolor**: no tiene esos receptores. Por eso una lesión pulmonar duele solo cuando llega a la **pleura parietal**.',
        'La **expectoración** muestra qué hay en el árbol bronquial: normalmente se producen hasta **~100 mL/día** de moco que se **degluten** sin darnos cuenta (Merlín); cuando la producción supera eso, se expectora, y su **aspecto** orienta a la causa.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Tos**: espiración brusca y explosiva, a **glotis primero cerrada**, que **libera la vía aérea** de secreciones y cuerpos extraños; es un **reflejo defensivo** y usualmente **no debe inhibirse**. **Expectoración**: expulsión por la boca, mediante la tos, de las secreciones de la vía aérea inferior (el material es el **esputo**).' },
        { t: 'ojo', text: 'La tos es un síntoma **cardiorrespiratorio**: aparece tanto en enfermedades respiratorias como en la **insuficiencia cardíaca izquierda** (tos nocturna, seca, por congestión pulmonar).' },

        { t: 'sec', n: 2, titulo: 'Causas' },
        { t: 'paso', titulo: 'Estímulos que la disparan (Merlín)', items: ['**Inflamatorios**: infecciones, asma.', '**Mecánicos**: tumores, cuerpos extraños, compresión extrínseca.', '**Térmicos**: aire frío o caliente.', '**Químicos**: humo, gases irritantes.'] },
        {
          t: 'cuadro',
          titulo: 'La causa según el tiempo de evolución (Argente)',
          head: ['Tos', 'Duración', 'Causa más frecuente'],
          filas: [
            ['**Aguda**', '**< 3 semanas**', '**Infecciones del tracto respiratorio superior**'],
            ['**Subaguda**', '**3–8 semanas**', '**Posinfecciosa** (hiperreactividad bronquial posviral)'],
            ['**Crónica**', '**> 8 semanas**', '**Tabaquismo** (el 60 % de los fumadores tose); en no fumadores: **goteo nasal posterior, asma y reflujo gastroesofágico**; fármacos (**IECA**)'],
          ],
        },
        { t: 'ojo', text: 'Un **cambio en el tipo de tos de un fumador**, o la aparición de **expectoración hemoptoica**, obliga a pensar en **cáncer de pulmón** (Argente).' },

        { t: 'sec', n: 3 },
        {
          t: 'procedimiento',
          titulo: 'El reflejo tusígeno, en tiempos',
          pasos: [
            '**Inspiración** profunda.',
            '**Cierre de la glotis** (nervio recurrente).',
            '**Contracción** de los músculos espiratorios con la glotis cerrada: **sube mucho la presión intratorácica**.',
            '**Apertura brusca** de la glotis: el aire sale a gran velocidad arrastrando secreciones y partículas.',
          ],
          interpreta: ['Esa misma presión intratorácica alta explica las **complicaciones de la tos** (abajo).'],
        },

        { t: 'sec', n: 4, titulo: 'Clínica: tipos de tos y de expectoración' },
        {
          t: 'cuadro',
          titulo: 'Tos: clasificación (Argente)',
          head: ['Según', 'Tipos'],
          filas: [
            ['**Tiempo**', '**Aguda < 3 semanas** · subaguda 3–8 · **crónica > 8 semanas**'],
            ['**Clínica (secreciones)**', '**Seca** (no moviliza secreciones) · **húmeda**: **productiva** (las expectora o las deglute) o **no productiva**'],
            ['**Características**', 'Ver cuadro siguiente'],
            ['**Momento**', 'Matinal (bronquitis crónica, goteo posnasal) · **nocturna** (asma, reflujo, insuficiencia cardíaca izquierda)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Tos según sus características',
          head: ['Tos', 'Cómo es', 'Causa'],
          filas: [
            ['**Quintosa** (tos ferina)', 'Accesos paroxísticos («quintas»: en grupos de cinco o cada cinco horas) de espiraciones explosivas seguidas de una **inspiración intensa y ruidosa** (espasmo de glotis); emetizantes, nocturnos', '**Coqueluche** (*Bordetella pertussis*)'],
            ['**Coqueluchoide**', 'Como la quintosa pero **sin el componente inspiratorio**', 'Excitación del **neumogástrico** por **tumores mediastínicos**'],
            ['**Ronca o perruna**', 'Seca, intensa, en accesos **nocturnos**', '**Laringitis** glótica o subglótica'],
            ['**Bitonal**', 'De dos tonos', '**Parálisis de una cuerda vocal** por compromiso del **recurrente** (tumor mediastínico)'],
            ['**Emetizante**', 'Provoca vómitos', 'Habitual en **niños**'],
            ['**Tímida o reprimida**', 'El paciente evita toser', '**Compromiso pleural** (la tos aumenta el dolor)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Expectoración: tipos (Argente; Merlín)',
          head: ['Tipo', 'Cómo es', 'Pensar en'],
          filas: [
            ['**Seroso**', 'Líquido claro, amarillento o rosado (trasudación alveolar); en **grandes cantidades, como clara de huevo**', 'Edema pulmonar; el tipo «clara de huevo», en el **50 % de los carcinomas bronquioloalveolares**'],
            ['**Asalmonado**', 'Seroso teñido de sangre, «**lavado de carne**»', '**Edema agudo de pulmón**'],
            ['**Espumoso**', 'Con burbujas', 'Edema alveolar incipiente (**insuficiencia cardíaca**)'],
            ['**Mucoso**', 'Incoloro, transparente; de muy fluido a muy viscoso', 'Estados irritativos crónicos: **sinusitis, bronquitis, asma**'],
            ['**Mucopurulento o purulento**', 'Fluido, opaco, **amarillo o verdoso** (peroxidasa de los neutrófilos)', '**Infección** (bronquitis, neumonía, bronquiectasias)'],
            ['**Perlado**', 'Seudopurulento, con grumos; **cristales de Leyden** (proteína básica mayor de los **eosinófilos**), **sin infección**', '**Crisis asmática** en resolución'],
            ['**Numular**', 'Conglomerado redondo «en moneda» que se aplasta en el fondo del frasco', '**Caverna tuberculosa**, supuraciones, bronquiectasias'],
            ['**Hemoptoico**', 'Moco **mezclado con sangre** (estrías)', 'Bronquitis aguda, bronquiectasias, **cáncer de pulmón** (en un fumador), TEP'],
            ['**Herrumbroso**', 'Purulento teñido de sangre, color óxido', '**Neumonía** (neumocócica)'],
            ['Achocolatado · con membranas · con granos', '—', 'Absceso **amebiano** · **hidatidosis** · actinomicosis'],
          ],
        },
        { t: 'valores', titulo: 'Cantidad', filas: [['Normal', 'Hasta ~100 mL/día, que se degluten (Merlín)'], ['**> 200 mL en 24 h**', 'Sospechar **bronquiectasias o cavitación** (TBC, absceso): pedir examen **bacteriológico, micológico y citológico**'], ['**Estratificación** en el vaso', '3 capas: **inferior purulenta, media mucosa, superior serosa** (bronquiectasias, absceso; en el absceso, una 4.ª de detritos)'], ['**Vómica**', 'Expulsión **brusca y masiva** de pus y sangre al abrirse al bronquio una cavidad o absceso; en el **quiste hidatídico**, líquido claro «**agua de roca**» con membranas (hidatidoptisis)']] },
        { t: 'paso', titulo: 'Dolor torácico respiratorio', text: '**Puntada de costado**: punzante, intenso, que **aumenta con la inspiración y la tos** (por eso la tos se vuelve «tímida»). Aparece cuando la lesión llega a la **pleura parietal** (neumonía, pleuritis, neumotórax, infarto pulmonar por TEP).' },

        { t: 'sec', n: 5, titulo: 'Complicaciones de la tos (Argente)' },
        { t: 'paso', titulo: 'Por el aumento brusco de la presión intratorácica', items: ['Cansancio y fatiga (lo más frecuente).', '**Síncope tusígeno** (cae el retorno venoso y el gasto cardíaco).', '**Neumotórax** (rotura de bullas subpleurales).', 'Incontinencia de orina; desgarros musculares y **fracturas costales** (arcos 5.º a 7.º).', 'Sangrado de piel y mucosas: púrpura, **hemorragia subconjuntival**, epistaxis; vómitos, insomnio.'] },

        { t: 'sec', n: 7, titulo: 'Enfoque diagnóstico' },
        { t: 'paso', titulo: 'Anamnesis de la tos (Argente)', items: ['**Tiempo de evolución** (aguda, subaguda, crónica).', '**Características** y **momento** de aparición.', '**Síntomas acompañantes** (fiebre, expectoración, disnea, dolor, hemoptisis, pirosis, goteo nasal).', '**Fármacos** (IECA) y **tabaquismo**.'] },

        { t: 'sec', n: 8, titulo: 'Importancia terapéutica (Argente; Merlín)' },
        { t: 'clave', titulo: 'Por qué importa clasificarla', items: ['La **tos seca** mortifica al paciente: **debe sedarse**.', 'La **tos productiva** es un mecanismo de defensa: **se respeta** (no se inhibe).', 'La **tos húmeda no productiva** debe **facilitarse** para promover la expectoración.', 'La expectoración abundante se facilita con el **drenaje postural** (bronquiectasias).'] },

        { t: 'final', docente: ROCHA, q: '¿Cuáles son los motivos de consulta respiratorios?', a: '**Tos, expectoración, hemoptisis, disnea y dolor torácico** (puntada de costado); se agregan **cianosis**, sibilancias («silbidos en el pecho»), fiebre y alteraciones de la voz (disfonía). De cada uno se pregunta inicio, evolución, desencadenantes, horario y síntomas acompañantes. La disnea y la cianosis están desarrolladas en la unidad de signos y síntomas.' },
        { t: 'final', docente: ORTEGA, q: 'Clasificación de la tos.', a: 'Por **tiempo**: aguda (< 3 semanas), subaguda (3–8) y crónica (> 8). Por la **clínica**: seca, o húmeda productiva o no productiva (y eso cambia el tratamiento: la seca se seda, la productiva se respeta, la húmeda no productiva se facilita). Por sus **características**: quintosa, coqueluchoide, perruna, bitonal, emetizante. Por el **momento**: matinal o nocturna.' },
      ],
      oral: '«Los motivos de consulta respiratorios son la tos, la expectoración, la hemoptisis, la disnea, el dolor torácico y la cianosis. La tos es una espiración brusca a glotis cerrada que libera la vía aérea: es un reflejo con receptores en la vía aérea, la pleura y otros órganos, aferencias por el trigémino, el glosofaríngeo y el vago, centro en el bulbo y eferencia por el recurrente y los nervios espinales. Se clasifica por tiempo en aguda si dura menos de tres semanas, subaguda de tres a ocho y crónica más de ocho, cuya causa más frecuente es el tabaquismo; por la clínica en seca o húmeda, productiva o no, lo que define el tratamiento, porque la seca se seda y la productiva se respeta; y por sus características: quintosa, coqueluchoide, perruna, bitonal o emetizante. La expectoración es la expulsión del esputo y su aspecto orienta: serosa o asalmonada en el edema de pulmón, mucosa en la bronquitis y el asma, purulenta en la infección, perlada en el asma, numular en la caverna, herrumbrosa en la neumonía y hemoptoica en el cáncer; más de 200 mililitros por día hace pensar en bronquiectasias o cavitación. El dolor respiratorio es la puntada de costado, porque solo duele la pleura parietal.»',
      repreguntas: [
        { q: '¿Por qué una neumonía puede no doler?', a: 'Porque el parénquima no tiene inervación dolorosa: duele solo si llega a la pleura parietal.' },
        { q: '¿Qué es la tos bitonal?', a: 'Tos de dos tonos por parálisis de una cuerda vocal, por compresión del nervio recurrente (tumor de mediastino).' },
        { q: '¿Qué diferencia hay entre tos quintosa y coqueluchoide?', a: 'La coqueluchoide no tiene la inspiración ruidosa final; la produce la irritación del vago por tumores mediastínicos.' },
        { q: '¿Qué esputo da la neumonía neumocócica?', a: 'Herrumbroso: purulento teñido de sangre, color óxido.' },
        { q: '¿Qué son los cristales de Leyden?', a: 'Cristales de la proteína básica mayor de los eosinófilos: dan el esputo perlado del asma, sin infección.' },
      ],
      practica: {
        choice: [
          { q: 'Tos crónica es la que dura más de:', opciones: ['1 semana', '3 semanas', '8 semanas', '6 meses'], ok: 2, por: 'Aguda < 3 semanas, subaguda 3–8, crónica > 8.' },
          { q: 'Esputo asalmonado («lavado de carne»):', opciones: ['Neumonía neumocócica', 'Edema agudo de pulmón', 'Asma', 'Absceso'], ok: 1, por: 'Trasudado alveolar con hematíes del edema agudo de pulmón.' },
          { q: 'Tos bitonal:', opciones: ['Coqueluche', 'Laringitis', 'Parálisis de una cuerda vocal (recurrente)', 'Reflujo'], ok: 2, por: 'Compresión del nervio recurrente (tumor de mediastino).' },
          { q: 'Expectoración > 200 mL/24 h sugiere:', opciones: ['Asma leve', 'Bronquiectasias o cavitación', 'Edema agudo de pulmón', 'Bronquitis aguda viral'], ok: 1, por: 'Argente: bronquiectasias o cavidad (TBC, absceso).' },
          { q: 'Conducta ante una tos productiva:', opciones: ['Sedarla siempre', 'Respetarla: es defensiva', 'Suprimirla con codeína', 'Ignorarla'], ok: 1, por: 'La seca se seda; la productiva se respeta; la húmeda no productiva se facilita.' },
        ],
        desarrollo: [
          { q: 'Explicá el reflejo de la tos.', a: 'Receptores (vía aérea, pleura, pericardio, diafragma, esófago) → V, IX, X → centro bulbar → recurrente (glotis) y nervios espinales; inspiración, cierre glótico, contracción a glotis cerrada, apertura brusca.' },
          { q: 'Clasificá la tos y decí por qué importa.', a: 'Tiempo, clínica, características y momento; la clínica define el tratamiento (sedar, respetar o facilitar).' },
          { q: 'Tipos de expectoración y qué sugiere cada uno.', a: 'Serosa/asalmonada (edema), mucosa (bronquitis, asma), purulenta (infección), perlada (asma), numular (caverna), hemoptoica (cáncer), herrumbrosa (neumonía), vómica (absceso, hidatidosis).' },
          { q: 'Causas de tos crónica.', a: 'Tabaquismo; en no fumadores goteo posnasal, asma, reflujo; IECA.' },
          { q: 'Complicaciones de la tos.', a: 'Fatiga, síncope tusígeno, neumotórax, fracturas costales, incontinencia, hemorragia subconjuntival.' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 33 (pp. 536–540) · Instituto Merlín, PDF 4 y clase grabada «Semiología respiratoria» · Apunte de Ortega, pp. 72–76.',
    },
    {
      tema: 'hemoptisis',
      grupo: 'Motivos de consulta respiratorios',
      titulo: 'Hemoptisis',
      porque: [
        'El pulmón tiene **doble irrigación**: la **arteria pulmonar** (baja presión, hematosis) y las **arterias bronquiales** (presión **sistémica**, nutren bronquios y pleura visceral). **La mayoría de las hemoptisis vienen de las bronquiales** (Argente): por eso pueden ser abundantes.',
        'La sangre viene del **árbol respiratorio**, por eso sale **con tos**, **roja, rutilante y espumosa** (mezclada con aire) y **alcalina**.',
        'En la **hematemesis** viene del tubo digestivo: sale **con vómito**, **rojo negruzca** (sangre digerida por el ácido), con **restos de alimento**, y luego aparece **melena**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Expectoración de sangre que proviene del árbol respiratorio** (subglótico). Puede ser sangre mezclada con secreciones (**expectoración hemoptoica**) o **sangre pura**. Aparece tras un golpe de tos, con **cosquilleo** en la faringe y **sabor salobre**; es **rojo rutilante**, con **burbujas** y de reacción **alcalina** (Argente).' },
        { t: 'cuadro', titulo: 'Diagnóstico diferencial', head: ['', 'Hemoptisis', 'Hematemesis'], filas: [
          ['Cómo sale', 'Con **tos**, precedida de cosquilleo', 'Con **vómito**, precedida de náuseas'],
          ['Color', '**Roja, rutilante, espumosa**', '**Rojo negruzca** o «borra de café» (sangre digerida)'],
          ['Contenido', 'Sin alimento', '**Restos de alimento**, coágulos'],
          ['Reacción', '**Alcalina**', '**Ácida**'],
          ['Después', 'Esputos hemoptoicos', '**Melena**'],
          ['Antecedentes', 'Respiratorios, tabaquismo, TBC, cardiopatía', 'Úlcera, AINE, alcohol, cirrosis'],
        ], marca: 1 },
        { t: 'final', docente: VEGA, q: 'Hematemesis vs hemoptisis.', a: 'La **hemoptisis** sale **con la tos**, es **roja rutilante, espumosa** (con aire), **alcalina**, sin restos de alimento, precedida de cosquilleo y seguida de **esputos hemoptoicos**; hay antecedentes respiratorios. La **hematemesis** sale **con el vómito**, es **oscura en borra de café** (sangre digerida) o roja, **ácida**, con **restos de alimento** y se sigue de **melena**; antecedentes de úlcera, AINE, alcohol o cirrosis. Ortega: «ese cuadrito tienen que sabérselo».' },
        { t: 'ojo', text: 'Descartar también el sangrado de la rinofaringe: **epistaxis** (sangre roja **sin tos**, visible por las narinas o por vía nasal posterior) y **gingivorragia** (sangre roja alcalina de encías inflamadas). Ante la duda, **examen otorrinolaringológico primero** (Argente).' },

        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas (Argente, cuadro 33-3)', head: ['Grupo', 'Causas'], filas: [
          ['**Inflamatorias**', '**Bronquitis**, **bronquiectasias**, **tuberculosis**, absceso de pulmón, neumonía bacteriana, micetoma por *Aspergillus*'],
          ['**Neoplásicas**', '**Carcinoma broncógeno**, adenoma bronquial, metástasis endobronquiales, cáncer de laringe y tráquea'],
          ['**Vasculares**', '**Estenosis mitral**, **insuficiencia ventricular izquierda**, **TEP con infarto de pulmón**, hipertensión pulmonar, malformaciones (Rendu-Osler), vasculitis'],
          ['**Otras**', 'Diátesis hemorrágicas, traumatismos y procedimientos (broncoscopia, punción), quiste hidatídico, **catamenial** (endometriosis), cocaína'],
        ] },
        { t: 'clave', titulo: 'Las más frecuentes en nuestro medio (Ortega)', items: ['**1. Tuberculosis · 2. Bronquitis crónica · 3. Cáncer de pulmón · 4. Bronquiectasias.**'] },

        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'De dónde sangra', items: ['**Arterias bronquiales** (presión sistémica): la mayoría de los casos.', '**Arteria pulmonar**: rotura de **aneurismas de Rasmussen** en una caverna tuberculosa antigua.', '**Capilares y venas pulmonares** con hipertensión venocapilar: **estenosis mitral**, edema agudo de pulmón.'] },

        { t: 'sec', n: 4, titulo: 'Clínica: qué orienta en la anamnesis (Argente)' },
        { t: 'cuadro', head: ['Contexto', 'Pensar en'], filas: [
          ['Cuadro agudo, episodio único', '**Traqueobronquitis aguda**'],
          ['Episodios **reiterados en un fumador**', '**Cáncer broncógeno** o **bronquiectasias** (estas, con historia de expectoración copiosa)'],
          ['**Mujer joven**', '**Adenoma bronquial** (endoscopia)'],
          ['Antecedente de **cavidad** (TBC)', 'Caverna sangrante (Rasmussen), aspergiloma, bronquiectasias secuelares'],
          ['Cardiopatía, disnea, ortopnea', '**Estenosis mitral**, edema agudo de pulmón'],
          ['Dolor pleurítico + disnea súbita', '**TEP** con infarto pulmonar'],
          ['Inmunodeprimido (quimioterapia, trasplante)', 'Plaquetopenia, infección micótica, hemorragia alveolar difusa'],
        ] },
        { t: 'paso', titulo: 'Si el paciente siente un **cosquilleo localizado** en el tórax justo antes de sangrar, orienta al **sitio** del sangrado.' },

        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Qué buscar (Argente)', items: ['**Pérdida de peso** y deterioro del estado general (TBC, cáncer).', '**Fiebre** (TBC, absceso).', '**Examen cardiovascular**: estenosis mitral, hipertensión pulmonar.', 'Roncus o sibilancias **localizados** y estertores: ayudan a **localizar** el sangrado.', 'Signos de repercusión: taquipnea, hipoxia, taquicardia, hipotensión.'] },

        { t: 'sec', n: 6 },
        { t: 'cuadro', titulo: 'Magnitud (apunte de Ortega)', head: ['Grado', 'Volumen'], filas: [
          ['Leve', 'Hasta 250 mL (esputos teñidos o estrías)'],
          ['Moderada', '250–500 mL'],
          ['Grave', '500–600 mL en 24–48 h'],
          ['**Masiva**', '**> 600 mL**'],
        ] },
        { t: 'ojo', text: '**Argente** divide en **no masiva y masiva** y aclara que no hay criterio uniforme (algunos autores: **100–600 mL/24 h**). Lo que define la **masiva es la clínica**: hemoptisis con **taquipnea, hipoxia y mala mecánica respiratoria** = **emergencia**; mata por **asfixia** (la sangre inunda la vía aérea) e **hipovolemia**. Es el **5 %** de las hemoptisis.' },

        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios (Argente)', items: ['**Laboratorio**: hemograma (magnitud, plaquetas), **coagulación**, función renal (síndromes pulmón-riñón).', '**Radiografía de tórax**: primer estudio.', '**Fibrobroncoscopia**: localiza el sangrado y toma muestras; con sangrado activo y repercusión hemodinámica, **inmediatamente después de la radiografía**, sin esperar la TC.', 'TC de tórax; **esputo**: bacteriológico (BAAR), micológico y citológico.'] },
        { t: 'ojo', text: 'Con radiografía y broncoscopia normales a veces no se encuentra la causa (**hemoptisis criptogénica**): pronóstico favorable.' },
      ],
      oral: '«La hemoptisis es la expectoración de sangre proveniente del árbol respiratorio, por debajo de la glotis. Sale con la tos, precedida de cosquilleo, es roja rutilante, espumosa y alcalina, sin restos de alimento. Se diferencia de la hematemesis, que sale con el vómito, es oscura, ácida, con restos de alimento y se sigue de melena, y de la epistaxis y la gingivorragia. La mayoría sangra de las arterias bronquiales, que tienen presión sistémica. Las causas pueden ser inflamatorias —bronquitis, bronquiectasias, tuberculosis—, neoplásicas —el carcinoma broncógeno—, vasculares —estenosis mitral, insuficiencia ventricular izquierda, TEP— y otras como las coagulopatías. Por volumen va de leve a masiva, pero lo que define la masiva es la repercusión: taquipnea, hipoxia y mala mecánica respiratoria; es una emergencia porque mata por asfixia. Pido hemograma, coagulación, radiografía de tórax y broncoscopia.»',
      repreguntas: [
        { q: '¿Cómo diferenciás hemoptisis de hematemesis?', a: 'Hemoptisis: con tos, roja espumosa, alcalina, sin alimento. Hematemesis: con vómito, oscura, ácida, con alimento, luego melena.' },
        { q: '¿Por qué la hemoptisis masiva mata?', a: 'Sobre todo por asfixia (la sangre inunda la vía aérea), además de la hipovolemia.' },
        { q: '¿Qué causa cardíaca da hemoptisis?', a: 'La estenosis mitral, por hipertensión venocapilar pulmonar; también el edema agudo de pulmón y el TEP.' },
        { q: '¿De qué arterias sangra la mayoría de las hemoptisis?', a: 'De las bronquiales, que tienen presión sistémica.' },
      ],
      practica: {
        choice: [
          { q: 'Dato a favor de hemoptisis:', opciones: ['Reacción ácida', 'Restos de alimento', 'Sangre roja espumosa con la tos', 'Melena posterior'], ok: 2, por: 'Lo demás es de hematemesis.' },
          { q: 'Según Argente, lo que define la hemoptisis masiva es:', opciones: ['Cualquier volumen > 50 mL', 'La repercusión: taquipnea, hipoxia, mala mecánica respiratoria', 'Que sea sangre pura', 'Que haya fiebre'], ok: 1, por: 'No hay criterio de volumen uniforme; manda la clínica.' },
          { q: 'Causa cardíaca clásica de hemoptisis:', opciones: ['Estenosis aórtica', 'Estenosis mitral', 'Insuficiencia tricuspídea', 'Pericarditis'], ok: 1, por: 'Hipertensión venocapilar pulmonar.' },
          { q: 'La mayoría de las hemoptisis provienen de:', opciones: ['Arteria pulmonar', 'Arterias bronquiales', 'Venas pulmonares', 'Capilares alveolares'], ok: 1, por: 'Presión sistémica.' },
          { q: 'Hemoptisis reiterada en mujer joven no fumadora: sospechar', opciones: ['Adenoma bronquial', 'Bronquitis crónica', 'Enfisema', 'Asma'], ok: 0, por: 'Argente: confirmar con endoscopia.' },
        ],
        desarrollo: [
          { q: 'Definí hemoptisis y diferenciala de hematemesis, epistaxis y gingivorragia.', a: 'Ver cuadro; epistaxis y gingivorragia: sangre de nariz o encías, sin tos; ante la duda, examen ORL.' },
          { q: 'Clasificá la hemoptisis.', a: 'Ortega: leve < 250, moderada 250–500, grave 500–600, masiva > 600 mL. Argente: no masiva vs masiva, definida por la repercusión.' },
          { q: 'Causas de hemoptisis.', a: 'Inflamatorias, neoplásicas, vasculares y otras (cuadro).' },
          { q: '¿Cómo estudiás a un paciente con hemoptisis?', a: 'Anamnesis orientada, examen físico, hemograma, coagulación, función renal, Rx de tórax, broncoscopia, TC, esputo.' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 33 (pp. 540–543) · Instituto Merlín, PDF 4 y clase grabada · Apunte de Ortega, pp. 75–76 · Clase de Ortega hd-1 08:10.',
    },
    {
      tema: 'ef-torax',
      grupo: 'Examen físico del tórax',
      titulo: 'Exploración física del tórax',
      porque: [
        'Cada método detecta **qué hay debajo de la pared**: aire, líquido o tejido sólido. El pulmón normal es **aire en una esponja**: vibra bien, suena **sonoro** y se escucha el **murmullo vesicular**.',
        'Las **vibraciones vocales** viajan por la columna de aire y el tejido: **aumentan** si el pulmón se vuelve sólido con el **bronquio abierto** (neumonía); **disminuyen o se abolen** si algo las bloquea: un bronquio tapado (atelectasia), aire o líquido entre el pulmón y la pared (neumotórax, derrame).',
        'Con la **inspección dinámica** ya se presume el trastorno: **restrictivo** (taquipnea con hipopnea) u **obstructivo** (tiraje, bradipnea, espiración prolongada).',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Antes de empezar: posición y reparos' },
        {
          t: 'paso',
          titulo: 'Reparos anatómicos (Argente; Merlín)',
          items: [
            'Paciente **sentado**, con el tórax descubierto; se compara **siempre** un hemitórax con el otro. Orden: **inspección, palpación, percusión y auscultación**.',
            '**Ángulo de Louis**: unión del manubrio con el cuerpo del esternón, a la altura del **2.º cartílago costal**; debajo está el 2.º espacio intercostal (**desde ahí se cuentan las costillas**).',
            'Clavícula, horquilla esternal, apéndice xifoides y **ángulo epigástrico**; **mamilas**: 4.º espacio en el hombre.',
            'Escápulas: la espina corresponde a **T3** y el ángulo inferior a **T7**. **C7**: apófisis espinosa prominente.',
            'Por **delante** se exploran sobre todo los **lóbulos superiores** (y el medio a derecha); por **detrás**, los **inferiores**.',
          ],
        },

        { t: 'sec', n: 2, titulo: 'Inspección general y estática' },
        { t: 'paso', titulo: 'Alteraciones generales que se ven al entrar el paciente', items: ['**Estado de nutrición** (caquexia, obesidad), **cianosis**, **aleteo nasal**, uso de **músculos accesorios** (esternocleidomastoideos: crisis asmática).', '**Facies**: bronquítico crónico «**abotagado azul**»; **neumónica** (eritema malar del lado de la neumonía y **herpes labial**); **síndrome mediastínico**: facies abotagada, circulación colateral y **edema en esclavina**.', 'Piel: cicatrices, fístulas, atrofias musculares (TBC), **ginecomastia** (unilateral en el cáncer de pulmón; bilateral en la cirrosis).'] },
        {
          t: 'cuadro',
          titulo: 'Tórax estático: deformaciones (Argente, fig. 35-4)',
          head: ['Tipo', 'Cómo es', 'Causa'],
          filas: [
            ['**En tonel o enfisematoso**', 'Aumento de **todos los diámetros**, sobre todo el **anteroposterior**', '**Enfisema** (atrapamiento aéreo)'],
            ['**Paralítico, plano o tísico**', 'Diámetro **vertical alargado** y **anteroposterior reducido**', 'Variante congénita o **TBC crónica**'],
            ['**Cifoescoliótico**', 'Deformado por la columna', 'Alteraciones de la columna vertebral'],
            ['**Pectus excavatum** (en embudo, infundibuliforme, acanalado o «de zapatero»)', 'Hundimiento del esternón', '**Desarrollo anormal del diafragma**'],
            ['**Pectus carinatum** (en quilla, carena o «**pecho de pollo**»)', 'Esternón prominente', '**Crecimiento desproporcionado de las costillas**'],
            ['Raquítico', '**Rosario raquítico** (nódulos condrocostales)', 'Raquitismo'],
            ['**Unilaterales**', '**Abovedamiento**: derrame pleural voluminoso, **neumotórax a tensión** · **Retracción**: sínfisis pleural, paquipleuritis, **atelectasia** obstructiva', 'Más visibles en niños (tórax elástico)'],
          ],
        },
        { t: 'ojo', text: 'Cuidado: en una clase se dijo «pecho de paloma» para el excavatum. Argente llama **«pecho de pollo» al carinatum** (en quilla), no al excavatum.' },

        { t: 'sec', n: 3, titulo: 'Inspección dinámica' },
        {
          t: 'cuadro',
          titulo: 'Tipo, frecuencia, amplitud y ritmo (Argente cap. 35)',
          head: ['Parámetro', 'Normal', 'Alteraciones'],
          filas: [
            ['**Tipo respiratorio**', '**Costal superior** en la mujer · **costoabdominal** en el hombre · **abdominal** en el niño', '**Inversión**: mujer con fractura costal o pleuritis (pasa a costoabdominal); hombre con ascitis a tensión, peritonitis o posoperatorio abdominal (pasa a costal)'],
            ['**Frecuencia**', '**12–24 rpm** en el adulto (promedio 18); se cuenta con la mano sobre el tórax **≥ 30 s a 1 min**', '**Taquipnea** (fiebre, anemia, ansiedad) · **bradipnea** (atletas, sedantes, narcóticos, **HTE**, coma)'],
            ['**Amplitud**', '—', '**Batipnea** (profunda) · **hipopnea** (superficial) · **polipnea o hiperpnea** (taquipnea + profundidad ↑: ejercicio)'],
            ['**Ritmo**', 'Inspiración : espiración : pausa = **3 : 2 : 1**', 'Patrones anormales (abajo)'],
          ],
        },
        { t: 'ojo', text: 'El apunte de Ortega da **16–24 rpm**; Argente **12–24 (promedio 18)**, y es lo que repite Merlín. En el niño la frecuencia es mayor (puede llegar a ~60 en el lactante).' },
        {
          t: 'cuadro',
          titulo: 'Patrones respiratorios anormales — pregunta del Dr. Ortega',
          head: ['Patrón', 'Cómo es', 'Causa / mecanismo'],
          filas: [
            ['**Cheyne-Stokes** (ciclopnea, respiración periódica)', 'Respiraciones de amplitud **creciente y luego decreciente**, seguidas de **apnea de 10–30 s**; la transición es **gradual**', '**Hipersensibilidad al CO2** (hiperventila, el CO2 cae tanto que hay apnea central; al subir el CO2 vuelve a hiperventilar) + retraso circulatorio pulmón-arteria por ↓ gasto. **30 % de la insuficiencia cardíaca estable**; aterosclerosis, meningitis, encefalitis, hemorragias, infartos, traumatismos y tumores del SNC'],
            ['**Biot**', 'Ciclos de respiraciones de **igual o distinta profundidad** que alternan con **apneas de duración variable** (irregular)', '**Meningitis** (característica), lesión bulbar; la lesión baja de la protuberancia da la respiración **en salvas**'],
            ['**Kussmaul**', '**Inspiración amplia, profunda y ruidosa** → pausa breve → **espiración corta y quejumbrosa** → pausa más larga', '**Acidosis metabólica**: **cetoacidosis diabética**, **uremia**; hiperventila para eliminar CO2'],
            ['Alternante', 'Respiraciones amplias alternadas con pequeñas', 'Caquécticos'],
            ['Suspirosa', 'Profundas, ruidosas, con angustia y «sed de aire»', 'Neurosis de angustia'],
            ['**Paradójica** (volet costal, tórax inestable)', 'La zona fracturada **se hunde en la inspiración**', '**Fracturas costales múltiples** o con fractura de esternón'],
          ],
        },
        { t: 'final', docente: ORTEGA, q: 'Cheyne-Stokes, Biot y Kussmaul.', a: '**Cheyne-Stokes**: respiración periódica con amplitud creciente-decreciente y apnea de 10–30 s, con transición gradual; por **hipersensibilidad del centro al CO2**; **insuficiencia cardíaca** (30 % de la IC estable) y lesiones neurológicas. **Biot**: ciclos irregulares que alternan con apneas de duración variable; característica de la **meningitis** (lesión bulbar). **Kussmaul**: inspiración profunda y ruidosa, pausa, espiración corta y quejumbrosa; **acidosis metabólica** (cetoacidosis diabética, uremia).' },
        { t: 'clave', titulo: 'Signos de dificultad ventilatoria (Argente)', items: ['**Aleteo nasal** inspiratorio.', '**Tiraje**: hundimiento de los espacios intercostales o de las fosas supraesternal y supraclaviculares por **aumento de la presión negativa intratorácica**.', 'Uso de **músculos accesorios**: esternocleidomastoideos, trapecios e intercostales.', '**Respiración en balancín**: el abdomen **se deprime en la inspiración** = signo de **claudicación diafragmática**.'] },
        {
          t: 'cuadro',
          titulo: 'Qué trastorno presupone la inspección dinámica (Argente; «pregunta de examen» en Merlín)',
          head: ['Patrón', 'Se ve', 'Ejemplos'],
          filas: [
            ['**Restrictivo** (no se expande)', '**Taquipnea con hipopnea**', 'Condensación, atelectasia, intersticiopatías, **derrame pleural**, **neumotórax**'],
            ['**Obstructivo intratorácico** (el aire entra y no sale)', '**Tiraje, bradipnea y espiración prolongada**', '**Asma**, bronquitis crónica (EPOC)'],
            ['**Obstructivo extratorácico** (vía aérea alta)', '**Dificultad inspiratoria**, tiraje, **cornaje o estridor laríngeo** (y disfonía)', '**Cuerpo extraño en laringe** (niño < 5 años), laringitis, tumor'],
          ],
        },

        { t: 'sec', n: 4, titulo: 'Palpación' },
        { t: 'paso', titulo: 'Partes blandas y caja torácica', items: ['Primero **mano plana** (la «mano de escultor» de Merlín), caliente, por todas las regiones; después palpación **profunda** de lo que llamó la atención.', '**Dolor de la pared**: síndrome de **Tietze** (osteocondritis condrocostal: duele al palpar), **fracturas costales** (dolor y crepitación al comprimir), **neuralgia intercostal** (puntos de **Valleix**: vertebral, lateral, esternal).', '**Enfisema subcutáneo**: crepitación fina bajo la piel (neumotórax traumático, perforación esofágica, ventilación mecánica).', '**Frémito o roce pleural**: vibración por el roce de las pleuras inflamadas; mejor en **inspiración**, regiones **infraaxilar e inframamaria**; en la pleuritis seca y antes y después del derrame.', '**Frémito bronquial (roncus palpable)**: secreciones espesas; **cambia con la tos**.', '**Adenopatías** supraclaviculares, cervicales y axilares (cáncer, TBC, tumores del mediastino); **edema en esclavina**.'] },
        { t: 'procedimiento', titulo: 'Elasticidad torácica', pasos: ['Una palma **por delante** (esternón) y la otra **diametralmente opuesta por detrás** (columna).', 'Al **final de la espiración**, comprimir tratando de acercarlas; comparar ambos lados.'], interpreta: ['De **escaso valor** (depende de edad y sexo: mayor en niños y mujeres).', '↓ bilateral: **enfisema**, espondilitis anquilosante · ↓ unilateral: derrame voluminoso, grandes tumores.'] },
        { t: 'procedimiento', titulo: 'Expansión torácica', pasos: ['**Vértices por detrás** (maniobra de **Ruault**): manos sobre los **trapecios**, pulgares juntos en la línea media (a nivel de C7), dedos hacia las fosas supraclaviculares; el paciente inspira y se mira cuánto se separan los pulgares.', '**Vértices por delante**: pulgares en la región **costoclavicular** (clavículas), dedos apoyados sobre los trapecios.', '**Regiones infraclaviculares** (maniobra de **Loewenberg**): manos planas debajo de las clavículas.', '**Bases por detrás**: pulgares juntos en la columna **por debajo de los ángulos escapulares**, dedos abrazando la línea axilar media; inspiración profunda.', '**Bases por delante**: pulgares junto al **apéndice xifoides** siguiendo el reborde costal, dedos en la línea axilar media.'], interpreta: ['Normal: empieza al **mismo tiempo** y con la **misma amplitud** en zonas simétricas.', '↓ **bilateral**: enfisema (lo más frecuente), fibrosis difusa, derrames bilaterales.', '↓ **unilateral**: sínfisis pleural, **atelectasia**, **derrame masivo**, **neumotórax total**.', '↓ **localizada** (lo más frecuente): TBC o cáncer de un vértice; adherencias o derrames pequeños de una base.'] },
        { t: 'procedimiento', titulo: 'Vibraciones vocales (VV)', pasos: ['Con la **palma** de la mano (o el **borde cubital** para delimitar), recorrer **comparativamente** ambos hemitórax **de arriba abajo**.', 'El paciente dice «**treinta y tres**» (o «ferrocarril»).', 'Orden: **por detrás**, luego **por delante** y por último las regiones **laterales**.'], interpreta: ['Se originan en las cuerdas vocales y viajan por la tráquea y los bronquios hasta el parénquima, la pleura y la pared. Son más notorias en el hombre (voz más grave). **Solo la asimetría es anormal**.'] },
        {
          t: 'cuadro',
          titulo: 'Vibraciones vocales: cuándo cambian (Argente)',
          head: ['', 'Condición', 'Ejemplos'],
          filas: [
            ['**Aumentadas**', 'Tres condiciones: **condensación** del parénquima + **bronquio permeable** hasta el foco + **contacto con la pared**', '**Neumonía** (block neumónico); caverna periférica grande comunicada con un bronquio'],
            ['**Disminuidas**', 'Algo **dificulta la transmisión**: en el bronquio (tapado), en el pulmón (menos vibrátil) o entre pulmón y pared (líquido, aire, pared gruesa)', '**Atelectasia** (bronquio obstruido), cuerpo extraño, **enfisema**, **derrame**, **neumotórax**, obesidad'],
            ['**Abolidas**', 'Lo mismo pero más intenso', '**Derrame voluminoso**, **neumotórax total**, atelectasia completa'],
          ],
        },
        { t: 'ojo', text: '«Pregunta de examen» (Merlín): **¿por qué la neumonía aumenta las VV y la atelectasia y el derrame las disminuyen?** En la neumonía el líquido (exudado) **reemplaza el aire dentro del alvéolo** con el bronquio abierto: el tejido homogéneo transmite mejor. En la **atelectasia** el bronquio está **tapado** (no llega la vibración) y en el **derrame** el líquido está **por fuera del pulmón**, en la pleura, y frena la transmisión.' },

        { t: 'sec', n: 5, titulo: 'Percusión' },
        {
          t: 'cuadro',
          titulo: 'Sonidos de percusión',
          head: ['Sonido', 'Dónde / cuándo'],
          filas: [
            ['**Sonoridad** (normal)', 'Pulmón aireado; adelante, del **1.º al 3.º–4.º espacio**'],
            ['**Submatidez**', 'Menos aire (p. ej., el pulmón que cubre el hígado: **4.º–5.º espacio derecho**)'],
            ['**Matidez**', 'Sin aire: hígado (desde el **5.º–6.º espacio** derecho), corazón · patológica: **neumonía, atelectasia, derrame**'],
            ['**Timpanismo**', 'Órganos con solo aire: **espacio semilunar de Traube**'],
            ['**Hipersonoridad**', 'Pulmón hiperaireado: **enfisema**, **crisis asmática** (atrapamiento aéreo), **neumotórax**'],
          ],
        },
        { t: 'procedimiento', titulo: 'Percusiones especiales', pasos: ['**Dígito-digital**, de arriba abajo y **comparando** los lados; **campos de Krönig** en los vértices (sonoridad sobre los hombros).', '**Excursión de las bases** (por detrás, paciente sentado): marcar dónde empieza la matidez con respiración normal; pedir **inspiración profunda sostenida**, volver a percutir y marcar: normal **desciende 4–6 cm**.', '**Columna vertebral**: percutir las apófisis espinosas de **C7 a T11**: normalmente es **sonora**; se vuelve **mate en el derrame pleural**.', '**Región lateral**: sentado o en decúbito lateral, **brazo elevado con la mano en la nuca**; percutir por la **línea axilar media** de arriba abajo: la base está en el **9.º espacio**; a la derecha pasa a la **matidez hepática**, a la izquierda al **Traube** (adelante) o a la **matidez esplénica** (atrás).'], interpreta: ['Excursión ↓ (2–3 cm): **enfisema**, derrame, parálisis diafragmática.', '**Columna mate** = derrame («pregunta de exámenes», Merlín).', 'Matidez que empieza **antes de lo normal** (2.º–3.º espacio) = pulmón **ocupado** (líquido, exudado) o **colapsado** (atelectasia).'] },
        { t: 'ojo', text: 'Si **desaparece la matidez hepática** hay aire libre en el peritoneo (**signo de Jobert**: perforación de víscera hueca).' },

        { t: 'sec', n: 6, titulo: 'Auscultación' },
        { t: 'paso', titulo: 'Técnica', items: ['Estetoscopio con **membrana**, paciente con la **boca entreabierta**, respirando profundo; de arriba abajo, comparando ambos lados, por detrás, adelante y en los costados.', 'Se ausculta: **ruidos normales** (laringotraqueal, broncovesicular, murmullo vesicular), **soplos** patológicos, **ruidos agregados** y la **voz** (broncofonía, pectoriloquia, egofonía). Ver el tema siguiente.'] },

        { t: 'final', docente: ROCHA, q: 'Maniobras del examen respiratorio.', a: 'Por pasos: **contar costillas** desde el ángulo de Louis; **inspección** estática (forma, deformaciones) y dinámica (tipo, frecuencia, amplitud, ritmo, dificultad); **palpación** de partes blandas, **elasticidad**, **expansión** de vértices (**Ruault**), regiones infraclaviculares (**Loewenberg**) y bases, y **vibraciones vocales** («33», palma, comparando); **percusión** dígito-digital comparativa, **campos de Krönig**, **excursión de las bases** (4–6 cm), percusión de la **columna** (sonora) y la región lateral; **auscultación** con membrana, boca abierta, comparando, y de la voz (broncofonía, pectoriloquia, egofonía).' },
        { t: 'maniobras', ids: ['torax-topografia', 'contar-costillas', 'torax-inspeccion-estatica', 'torax-inspeccion-dinamica', 'torax-palpacion-expansion', 'vibraciones-vocales', 'torax-percusion', 'torax-auscultacion'] },
      ],
      oral: '«El examen del tórax se hace con inspección, palpación, percusión y auscultación, con el paciente sentado y comparando siempre ambos lados. Primero ubico los reparos: el ángulo de Louis marca el segundo cartílago costal y desde ahí cuento los espacios; la espina de la escápula está a nivel de T3 y el ángulo inferior a nivel de T7. En la inspección general busco nutrición, cianosis, facies y uso de músculos accesorios; en la estática, la forma —en tonel, paralítico, excavatum, carinatum— y abovedamientos o retracciones; en la dinámica, tipo, frecuencia —12 a 24 por minuto—, amplitud y ritmo, patrones como Cheyne-Stokes, Biot o Kussmaul y signos de dificultad: aleteo, tiraje, músculos accesorios y balancín. Con eso ya presumo si es restrictivo o obstructivo. En la palpación evalúo partes blandas, elasticidad, expansión de vértices con Ruault y de bases, y vibraciones vocales haciéndole decir 33: aumentan solo en la condensación con bronquio permeable. En la percusión busco sonoridad, matidez o hipersonoridad, la excursión de las bases de 4 a 6 centímetros y la columna, que es sonora y se vuelve mate en el derrame. Y en la auscultación, el murmullo vesicular, los soplos, los ruidos agregados y la voz.»',
      repreguntas: [
        { q: '¿Cuándo aumentan las vibraciones vocales?', a: 'Condensación + bronquio permeable + contacto con la pared: neumonía.' },
        { q: '¿Por qué un derrame abole las vibraciones vocales?', a: 'El líquido entre el pulmón y la pared bloquea la transmisión de la vibración.' },
        { q: '¿Qué es la maniobra de Ruault?', a: 'Evaluación de la expansión de los vértices por detrás: manos sobre los trapecios, pulgares en la línea media; se observa su separación al inspirar.' },
        { q: '¿Cuánto desciende normalmente la base pulmonar en inspiración?', a: 'Entre 4 y 6 cm (excursión de las bases).' },
        { q: '¿Qué es la respiración en balancín?', a: 'El abdomen se deprime en la inspiración: claudicación diafragmática.' },
        { q: '¿Cuándo es mate la columna?', a: 'En el derrame pleural; normalmente es sonora.' },
      ],
      practica: {
        choice: [
          { q: 'Respiración de Kussmaul:', opciones: ['Apneas irregulares por lesión bulbar', 'Inspiración profunda y ruidosa, espiración corta, en la acidosis metabólica', 'Crescendo-decrescendo con apnea', 'Hundimiento del tórax en la inspiración'], ok: 1, por: 'Cetoacidosis diabética, uremia.' },
          { q: 'Respiración característica de la meningitis:', opciones: ['Kussmaul', 'Biot', 'Suspirosa', 'Alternante'], ok: 1, por: 'Biot: ciclos irregulares con apneas de duración variable.' },
          { q: 'Patrón restrictivo en la inspección dinámica:', opciones: ['Tiraje, bradipnea, espiración prolongada', 'Taquipnea con hipopnea', 'Estridor inspiratorio', 'Kussmaul'], ok: 1, por: 'El obstructivo intratorácico da tiraje, bradipnea y espiración prolongada.' },
          { q: 'Frecuencia respiratoria normal del adulto según Argente:', opciones: ['8–12', '12–24', '24–30', '30–40'], ok: 1, por: 'Promedio 18.' },
          { q: 'Tórax en tonel:', opciones: ['Diámetro vertical alargado', 'Aumento de todos los diámetros, sobre todo el anteroposterior', 'Esternón hundido', 'Esternón en quilla'], ok: 1, por: 'Enfisema.' },
          { q: 'Pectus carinatum se debe a:', opciones: ['Desarrollo anormal del diafragma', 'Crecimiento desproporcionado de las costillas', 'TBC crónica', 'Cifoescoliosis'], ok: 1, por: 'El excavatum, al desarrollo anormal del diafragma.' },
        ],
        desarrollo: [
          { q: 'Describí el examen físico completo del tórax.', a: 'Reparos; inspección general, estática y dinámica; palpación (partes blandas, elasticidad, expansión, VV); percusión (sonoridad, Krönig, excursión, columna, lateral); auscultación.' },
          { q: 'Explicá Cheyne-Stokes, Biot y Kussmaul.', a: 'Ver cuadro.' },
          { q: '¿Cómo se explora la expansión torácica y qué significa su disminución?', a: 'Vértices (Ruault), infraclaviculares (Loewenberg), bases; ↓ bilateral, unilateral o localizada.' },
          { q: '¿Qué significa que las VV estén aumentadas o abolidas?', a: 'Aumentadas: condensación con bronquio permeable. Abolidas: líquido, aire o bronquio tapado.' },
          { q: 'Signos de dificultad ventilatoria.', a: 'Aleteo nasal, tiraje, músculos accesorios, respiración en balancín.' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 35 (pp. 554–562) · Instituto Merlín, PDF 4 y clases grabadas «Semiología respiratoria» 2 y 3 · Apunte de Ortega, pp. 78–89 · Baré-Califano, cap. 3.',
    },
    {
      tema: 'ruidos-agregados',
      grupo: 'Examen físico del tórax',
      titulo: 'Ruidos respiratorios normales y agregados',
      porque: [
        'Los ruidos **normales** nacen del aire: turbulento en la tráquea (**soplo laringotraqueal**: áspero, agudo) y alvéolos que se distienden (**murmullo vesicular**: suave, grave, inspiratorio). El pulmón aireado **filtra** los agudos: por eso en la periferia solo se oye el murmullo.',
        'Si el pulmón se **condensa** con el bronquio abierto, transmite el ruido de la tráquea: se oye un **soplo tubario** donde no debería.',
        '**Continuos** (secos, musicales): aire por un bronquio **estrechado**. **Discontinuos** (crepitantes y subcrepitantes): alvéolos que se despegan o aire que atraviesa **secreciones**.',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Ruidos normales' },
        {
          t: 'cuadro',
          head: ['Ruido', 'Dónde', 'Cómo es'],
          filas: [
            ['**Laringotraqueal** (soplo glótico)', 'Cuello (tráquea)', 'Áspero, **agudo**, inspiración y espiración (espiración más larga)'],
            ['**Broncovesicular**', 'Sobre grandes bronquios (manubrio, región interescapular)', 'Intermedio'],
            ['**Murmullo vesicular**', 'Todo el pulmón en contacto con la pared', 'Suave, **grave**, sobre todo **inspiratorio**'],
          ],
        },
        { t: 'paso', titulo: 'El murmullo puede estar', items: ['**Aumentado**: hiperventilación, lado sano que compensa.', '**Disminuido o abolido**: menos aire que entra (enfisema, asma grave: «**tórax silencioso**»), bronquio tapado (atelectasia), algo entre el pulmón y la pared (derrame, neumotórax, obesidad).'] },

        { t: 'sec', n: 2, titulo: 'Soplos patológicos (reemplazan al murmullo)' },
        {
          t: 'cuadro',
          head: ['Soplo', 'Cómo es', 'Dónde'],
          filas: [
            ['**Tubario**', 'Como el laringotraqueal pero más agudo', '**Neumonía** (condensación con bronquio permeable)'],
            ['**Cavitario o cavernoso**', 'Grave, hueco', 'Caverna **grande, vacía, cerca de la pleura y comunicada con un bronquio** (TBC), absceso'],
            ['**Pleurítico**', 'Suave, espiratorio, «en E» lejana', '**Borde superior de un derrame**'],
            ['**Anfórico**', 'Metálico, como soplar en una botella', '**Neumotórax**, grandes cavidades'],
          ],
        },

        { t: 'sec', n: 3, titulo: 'Ruidos agregados' },
        {
          t: 'cuadro',
          head: ['Ruido', 'Cómo es', 'Origen', 'Ejemplo'],
          filas: [
            ['**Sibilancias**', 'Silbido agudo, **musical**, continuo, sobre todo **espiratorio**', 'Bronquios **finos** estrechados', '**Asma** (difusas, polifónicas); tumor o cuerpo extraño (localizada, monofónica fija)'],
            ['**Roncus**', 'Grave, como ronquido; **se modifica con la tos**', 'Bronquios **gruesos** con secreciones', 'Bronquitis, EPOC'],
            ['**Estertores crepitantes**', 'Finos, **al final de la inspiración**, como frotar un mechón de pelo; **no se modifican con la tos**', '**Alvéolos** que se despegan', '**Neumonía** (inicio y resolución), **IC** (bases), fibrosis («velcro»)'],
            ['**Subcrepitantes** (de burbuja, mucosos)', 'Burbujeo más grueso en **ambas fases**; **se modifican con la tos**', 'Aire que atraviesa **secreciones bronquiales**', 'Bronconeumonía, bronquiectasias, edema de pulmón'],
            ['**Frote pleural**', 'Superficial, como frotar cuero; **ambas fases**, no cambia con la tos, **desaparece en apnea**', 'Pleuras inflamadas que rozan', '**Pleuritis** seca (desaparece si aparece derrame)'],
            ['**Estridor y cornaje**', 'Audible a distancia, **inspiratorio**', 'Obstrucción **alta** (laringe, tráquea)', 'Cuerpo extraño, laringitis, tumor'],
          ],
        },
        { t: 'final', docente: VEGA, q: 'Crepitantes vs subcrepitantes · sibilancias.', a: '**Crepitantes** (estertores finos): discontinuos, **finos**, **al final de la inspiración**, como frotar un mechón de pelo; nacen en el **alvéolo** que se despega; **no cambian con la tos**; neumonía (inicio y resolución), IC, fibrosis. **Subcrepitantes** (estertores gruesos, mucosos, de burbuja): más gruesos, en **ambos tiempos**, por aire que atraviesa **secreciones bronquiales**; **cambian con la tos**. **Sibilancias**: continuas, musicales, **agudas**, por **bronquios finos estrechados**, sobre todo **espiratorias** (asma: polifónicas; tumor o cuerpo extraño: monofónica fija).' },
        { t: 'ojo', text: 'La clase grabada de Merlín marca como **pregunta de examen** la equivalencia de nombres, pero la da al revés de Argente: dice «los crepitantes son los **secos** y los subcrepitantes los **húmedos**». En Argente, **estertores secos o continuos** = **sibilancias y roncus**; **estertores húmedos** (*rales*, *crackles*) = los **discontinuos**, que se dividen en **finos** (crepitantes) y **gruesos** (subcrepitantes). Si te preguntan «secos y húmedos», respondé: secos son los continuos y musicales; húmedos, los discontinuos, finos o gruesos.' },

        { t: 'sec', n: 4, titulo: 'Auscultación de la voz («33»)' },
        {
          t: 'cuadro',
          head: ['Hallazgo', 'Qué se oye', 'Dónde'],
          filas: [
            ['**Broncofonía**', 'Voz más resonante, sin nitidez', 'Condensación (neumonía)'],
            ['**Pectoriloquia** (y **pectoriloquia áfona**: el cuchicheo)', 'La voz (o el cuchicheo) se entiende clara', 'Condensación, cavernas; borde superior de derrames'],
            ['**Egofonía**', 'Voz temblorosa, nasal, «**de cabra**»', '**Borde superior del derrame**'],
            ['**Disminución**', 'Voz apagada', 'Derrame, neumotórax, atelectasia, enfisema'],
          ],
        },
        { t: 'maniobras', ids: ['torax-auscultacion'] },
      ],
      oral: '«Los ruidos normales son el soplo laringotraqueal, áspero y agudo, en la tráquea; el broncovesicular sobre los grandes bronquios; y el murmullo vesicular, suave, grave y predominantemente inspiratorio, en todo el pulmón. Los agregados se dividen en continuos o secos, musicales, por estrechez bronquial: sibilancias, agudas y espiratorias, típicas del asma, y roncus, graves, que cambian con la tos; y discontinuos: estertores crepitantes, alveolares, al final de la inspiración, que no cambian con la tos, como en la neumonía o la insuficiencia cardíaca, y subcrepitantes, bronquiales, que sí cambian con la tos. Además el frote pleural, superficial, en ambas fases, que desaparece en apnea, y el estridor de la obstrucción alta. También pueden aparecer soplos patológicos: tubario en la neumonía, cavernoso en la caverna, pleurítico por encima del derrame y anfórico en el neumotórax. Y en la voz, broncofonía y pectoriloquia en la condensación y egofonía en el borde del derrame.»',
      repreguntas: [
        { q: '¿Cómo diferenciás crepitantes de frote pleural?', a: 'Crepitantes: al final de la inspiración, alveolares. Frote: superficial, en ambas fases, desaparece en apnea y con el derrame.' },
        { q: '¿Qué ruido agregado se modifica con la tos?', a: 'Los roncus y los subcrepitantes (secreciones bronquiales); los crepitantes no.' },
        { q: '¿Qué es la egofonía y dónde se oye?', a: 'Voz temblorosa «de cabra», en el borde superior de un derrame pleural.' },
        { q: '¿Qué significa una sibilancia monofónica fija?', a: 'Obstrucción parcial de un bronquio por un tumor o un cuerpo extraño.' },
        { q: '¿Qué significa un tórax silencioso en una crisis asmática?', a: 'Que casi no entra aire: crisis de riesgo vital.' },
      ],
      practica: {
        choice: [
          { q: 'Ruido agregado que NO se modifica con la tos:', opciones: ['Roncus', 'Subcrepitantes', 'Crepitantes', 'Ninguno se modifica'], ok: 2, por: 'Los crepitantes son alveolares; roncus y subcrepitantes dependen de secreciones.' },
          { q: 'Frote pleural:', opciones: ['Solo inspiratorio, cambia con la tos', 'Ambos tiempos, superficial, desaparece en apnea', 'Musical, espiratorio', 'Al final de la inspiración, fino'], ok: 1, por: 'Y desaparece cuando se instala el derrame.' },
          { q: 'Soplo anfórico:', opciones: ['Neumonía', 'Derrame', 'Neumotórax o grandes cavidades', 'Asma'], ok: 2, por: 'Metálico, como soplar una botella.' },
          { q: 'Egofonía se oye en:', opciones: ['Centro de una neumonía', 'Borde superior del derrame', 'Neumotórax', 'Enfisema'], ok: 1, por: 'Voz temblorosa «de cabra».' },
          { q: 'Estridor/cornaje indica:', opciones: ['Obstrucción alta (laringe, tráquea)', 'Edema pulmonar', 'Asma leve', 'Derrame'], ok: 0, por: 'Inspiratorio, audible a distancia.' },
        ],
        desarrollo: [
          { q: 'Clasificá los ruidos respiratorios normales y agregados.', a: 'Normales: laringotraqueal, broncovesicular, murmullo. Agregados: continuos (sibilancias, roncus), discontinuos (crepitantes, subcrepitantes), frote, estridor; soplos patológicos.' },
          { q: 'Diferenciá crepitantes, subcrepitantes y frote pleural.', a: 'Ver cuadro y pregunta de De la Vega.' },
          { q: '¿Qué es el soplo tubario y por qué aparece?', a: 'Transmisión del ruido laringotraqueal por el parénquima condensado con bronquio permeable (neumonía).' },
          { q: 'Auscultación de la voz: broncofonía, pectoriloquia, egofonía.', a: 'Ver cuadro.' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 35 · Instituto Merlín, clases grabadas · Apunte de Ortega, pp. 87–89.',
    },
  ],
  noOlvidar: [
    { q: 'Tos por tiempo', a: 'Aguda < 3 sem (infección alta) · subaguda 3–8 (posinfecciosa) · crónica > 8 (tabaco; goteo posnasal, asma, reflujo, IECA).' },
    { q: 'Tos y tratamiento', a: 'Seca: se seda · productiva: se respeta · húmeda no productiva: se facilita.' },
    { q: 'Tos bitonal · coqueluchoide', a: 'Bitonal: parálisis de cuerda vocal (recurrente) · coqueluchoide: tumor mediastínico, sin inspiración ruidosa.' },
    { q: 'Esputos', a: 'Asalmonado: edema de pulmón · herrumbroso: neumonía · perlado: asma · numular: caverna · > 200 mL/día: bronquiectasias o cavidad.' },
    { q: 'Hemoptisis vs hematemesis', a: 'Tos, roja espumosa, alcalina, sin alimento vs vómito, oscura, ácida, con alimento, melena.' },
    { q: 'Hemoptisis masiva', a: 'Ortega > 600 mL; Argente: la define la repercusión (taquipnea, hipoxia); mata por asfixia.' },
    { q: 'Causas de hemoptisis', a: 'TBC, bronquitis crónica, cáncer de pulmón, bronquiectasias; estenosis mitral, IVI, TEP.' },
    { q: 'Ángulo de Louis', a: '2.º cartílago costal: desde ahí se cuentan los espacios.' },
    { q: 'FR normal', a: '12–24 rpm (Argente; promedio 18); ritmo 3:2:1.' },
    { q: 'Restrictivo vs obstructivo', a: 'Taquipnea + hipopnea vs tiraje + bradipnea + espiración prolongada; alto: estridor/cornaje inspiratorio.' },
    { q: 'VV aumentadas', a: 'Condensación + bronquio permeable + contacto con la pared (neumonía).' },
    { q: 'VV abolidas', a: 'Derrame, neumotórax, atelectasia.' },
    { q: 'Percusión', a: 'Matidez: neumonía, atelectasia, derrame · hipersonoridad: enfisema, asma, neumotórax · columna mate: derrame.' },
    { q: 'Excursión de bases', a: '4–6 cm.' },
    { q: 'Crepitantes', a: 'Alveolares, fin de inspiración, no cambian con la tos (neumonía, IC).' },
    { q: 'Sibilancias', a: 'Agudas, espiratorias, bronquios finos (asma).' },
    { q: 'Frote pleural', a: 'Ambas fases, superficial, desaparece en apnea y con el derrame.' },
    { q: 'Soplos', a: 'Tubario: neumonía · pleurítico y egofonía: borde del derrame · anfórico: neumotórax.' },
  ],
};

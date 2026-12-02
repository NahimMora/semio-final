import type { ApunteUnidad } from './tipos';

const ROCHA = 'Dra. Rocha';
const VEGA = 'Dr. De la Vega';
const ORTEGA = 'Dr. Ortega';

/*
 * Examen cardiovascular: pulsos, ruidos y soplos — apunte para el oral.
 * Base: apunte de Ortega («Examen físico cardiovascular normal» pp. 142–148, «patológico» pp. 149–162, «Pulso arterial» pp. 163–168,
 * «Pulso y presión venosa» pp. 171–175) y Merlín («Examen físico», «Pulso arterial y venoso», «Soplos»),
 * contrastados con Califano cap. 4–6 y Argente cap. 29.
 */
export const apunte: ApunteUnidad = {
  unidad: 'cardio-examen',
  temas: [
    {
      tema: 'ef-cardio',
      grupo: 'Inspección y palpación',
      titulo: 'Examen físico cardiovascular',
      porque: [
        'El **choque de la punta** es la punta del ventrículo izquierdo golpeando la pared en cada sístole: dice **dónde está** y **cómo trabaja** el ventrículo izquierdo. Si el VI crece, se desplaza **hacia abajo y afuera**.',
        'Los **focos** no están sobre las válvulas: están donde mejor **se oye** cada una, siguiendo la dirección de la sangre.',
      ],
      bloques: [
        { t: 'paso', titulo: 'Posición', text: 'Paciente en **decúbito dorsal** con el tórax levemente elevado, torso descubierto; examinador a la **derecha**. Inspección con luz tangencial, en espiración.' },
        {
          t: 'cuadro',
          titulo: 'Inspección y palpación del precordio',
          head: ['Hallazgo', 'Qué es', 'Patológico'],
          filas: [
            ['**Choque de la punta**', '**5.º espacio intercostal izquierdo**, en o por dentro de la línea **hemiclavicular**, ≤ 2 cm; el único latido normal', 'Desplazado **abajo y afuera** (agrandamiento del VI); **en cúpula** de Bard (hipertrofia); sostenido (estenosis aórtica, HTA)'],
            ['Si no se palpa', 'Llevar al paciente a **decúbito lateral izquierdo** (posición de **Pachón**)', 'Obesos, enfisema, derrame pericárdico'],
            ['**Otros latidos**', 'Normalmente no hay', 'Paraesternal izquierdo (VD: **maniobra de Dressler** con el talón de la mano)'],
            ['**Frémitos**', 'Vibración palpable de un soplo intenso (≥ 4/6)', 'Valvulopatía orgánica o shunt'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Focos de auscultación',
          head: ['Foco', 'Dónde'],
          filas: [
            ['**Aórtico**', '**2.º espacio intercostal derecho**, paraesternal'],
            ['**Pulmonar**', '**2.º espacio intercostal izquierdo**, paraesternal'],
            ['**Accesorio aórtico** (Erb)', '**3.º espacio intercostal izquierdo**, paraesternal'],
            ['**Tricuspídeo**', 'Base del **apéndice xifoides**'],
            ['**Mitral**', '**Choque de la punta** (5.º espacio, línea hemiclavicular)'],
          ],
        },
        { t: 'paso', titulo: 'Maniobras que ayudan', items: ['**Pachón** (decúbito lateral izquierdo): para el **foco mitral** (soplos mitrales, R3, R4).', '**Azoulay** (sentado, inclinado hacia adelante, en espiración): para la **base** (soplos aórticos).'] },
        { t: 'maniobras', ids: ['choque-de-punta', 'dressler', 'fremitos', 'percusion-precordial', 'focos-auscultacion'] },
        {
          t: 'cuadro',
          titulo: 'Latidos patológicos (Ortega pp. 149–151) — pregunta de la Dra. Rocha',
          head: ['Latido', 'Dónde / cómo', 'Causa'],
          filas: [
            ['**Choque de la punta patológico**', 'Desplazado, en **cúpula** (Bard), sostenido, en resorte', 'HVI, dilatación, estenosis mitral (ver abajo)'],
            ['**Paraesternal izquierdo 4.º–5.º EIC**', 'Sístole potente del **VD**: **maniobra de Dressler** (talón de la mano)', 'Hipertrofia del VD: HTP, estenosis pulmonar'],
            ['**2.º–3.º EIC izquierdo**', 'Latido de la **arteria pulmonar** (complejo de la pulmonar de **Chávez**)', 'HTP, dilatación de la pulmonar'],
            ['**2.º–3.º EIC derecho**', 'Latido de la **aorta ascendente**', '**Aneurisma** de aorta (HTA grave, valvulopatía aórtica)'],
            ['**3.º–4.º EIC izquierdo**', 'Latido **ectópico** en la región anterior', '**Aneurisma parietal** del VI tras un IAM anteroseptal'],
            ['**Diagonal**', 'Universal: la punta propulsa hacia afuera y se retrae la región superior derecha', 'HVI (IAo, IM, cardiopatía hipertensiva grave, miocardiopatía)'],
            ['**Diagonal invertido**', 'Propulsa la base, se retrae la punta', 'Aneurisma de aorta con IAo (luética); IM grave con megaaurícula'],
            ['**Sagital** (anteroposterior)', 'Propulsión paraesternal izquierda; signo de **Dressler**', 'Hipertrofia del VD: estenosis pulmonar, **Fallot**, HTP, Eisenmenger'],
            ['**Transversal** (en balancín)', 'Propulsa la base del hemitórax derecho y el epigastrio; **pulso hepático**', '**Insuficiencia tricuspídea**'],
            ['**Diastólicos**', 'Expansión paraesternal y xifoidea en la diástole', 'Pericarditis constrictiva, algunas miocardiopatías'],
          ],
        },
        { t: 'final', docente: ORTEGA, q: 'Choque de la punta.', a: 'Proyección en la pared de la **punta del corazón** por la contracción del **VI** en la sístole (punto de máximo impulso). Normal: **5.º EIC izquierdo, en la línea hemiclavicular o por dentro**, en un área **≤ 2 cm** (4.º EIC en niños, 6.º en ancianos). Tiene **dos componentes**: **levantamiento y endurecimiento** y **vibración** (R1). Se palpa con la palma y luego con los pulpejos; si no se percibe, **decúbito lateral izquierdo (Pachón)**, donde se desplaza 2–4 cm. Se analiza **ubicación, extensión, intensidad, duración y carácter**: **en cúpula de Bard** (HVI), **sostenido** (sobrecarga de presión: EAo, HTA), **breve, intenso y amplio** (IM), **en resorte** (estenosis mitral); desplazado **abajo y afuera** en la HVI y dilatación del VI.' },
        { t: 'final', docente: VEGA, q: 'Choque de la punta y en qué patología hay doble choque de la punta.', a: 'Choque normal (respuesta anterior). **Choque apexiano doble** (Argente, cap. 29): se palpa una **onda suplementaria** además del choque — es el **tremor cordis de Potain**, la expresión palpable del **ritmo de galope**. **Presistólico** (onda pequeña antes del choque): corresponde a un **R4** y se da en la **hipertrofia** con ventrículo poco distensible (HTA, estenosis aórtica, miocardiopatía hipertrófica). **Protodiastólico** (después del choque): corresponde a un **R3**, en el ventrículo **dilatado** (insuficiencia cardíaca). *En la lista de preguntas figura «(no lo patológico)»: si se refería a otra cosa, no lo pudimos confirmar en las fuentes.*' },
        { t: 'final', docente: ORTEGA, q: 'Frémito sistólico.', a: '**Frémito** (estremecimiento, *thrill*): vibración fina de la pared, la **expresión palpable de un soplo intenso (≥ 4/6)**. Indica **valvulopatía orgánica** o un **cortocircuito de izquierda a derecha** (CIV, ductus). El **sistólico** acompaña a soplos sistólicos intensos; por la **zona** se infiere la lesión (p. ej., 2.º EID en la **estenosis aórtica**). Se busca con la palma de la mano en cada foco.' },
        { t: 'final', docente: ORTEGA, q: 'Tetralogía de Fallot y anomalía de Ebstein.', a: 'Ortega las ubica como causas de **cianosis mixta** (cortocircuitos de derecha a izquierda). **Fallot**: **estenosis pulmonar**, **comunicación interventricular**, **aorta cabalgante** e **hipertrofia del VD** (latido sagital). **Ebstein**: válvula **tricúspide** con valvas excesivamente largas, desplazada hacia el ventrículo → **VD pequeño y aurícula derecha grande**, con **CIA**. Otras: transposición de grandes vasos, Eisenmenger.' },
      ],
      oral: '«El examen cardiovascular se hace con el paciente en decúbito dorsal, levemente elevado, y el examinador a su derecha. En la inspección y palpación del precordio busco el choque de la punta, el único latido normal: está en el quinto espacio intercostal izquierdo, en o por dentro de la línea hemiclavicular, y no supera los dos centímetros; si no lo encuentro, uso el decúbito lateral izquierdo o posición de Pachón. Se desplaza hacia abajo y afuera cuando crece el ventrículo izquierdo. Busco también otros latidos y frémitos. Después ausculto los focos: aórtico en el segundo espacio derecho, pulmonar en el segundo izquierdo, accesorio aórtico en el tercero izquierdo, tricuspídeo en el xifoides y mitral en la punta, con las posiciones de Pachón para la punta y Azoulay para la base.»',
      repreguntas: [
        { q: '¿Dónde está el choque de la punta y qué significa si se desplaza?', a: '5.º espacio intercostal izquierdo, línea hemiclavicular. Abajo y afuera: agrandamiento del ventrículo izquierdo.' },
        { q: '¿Qué es la posición de Pachón?', a: 'Decúbito lateral izquierdo: acerca la punta a la pared para palparla y auscultar el foco mitral.' },
        { q: '¿Qué es un frémito?', a: 'La vibración palpable de un soplo intenso (≥ 4/6).' },
      ],
      practica: {
        choice: [
          { q: 'Choque de la punta normal:', opciones: ['4.º EIC por fuera de la LHC', '5.º EIC izquierdo, en la LHC o por dentro, ≤ 2 cm', '6.º EIC en la línea axilar anterior', '2.º EIC paraesternal'], ok: 1, por: '4.º en niños; 6.º en ancianos.' },
          { q: 'Choque en cúpula de Bard:', opciones: ['Estenosis mitral', 'Hipertrofia del VI', 'Insuficiencia tricuspídea', 'Derrame pericárdico'], ok: 1, por: 'La estenosis mitral da choque «en resorte».' },
          { q: 'Maniobra de Dressler:', opciones: ['Palpa el VD con el talón de la mano paraesternal', 'Ausculta en decúbito lateral', 'Comprime el hígado', 'Inspiración profunda'], ok: 0, por: 'Latido sagital: hipertrofia del VD.' },
          { q: 'Doble choque de la punta presistólico:', opciones: ['R3, dilatación', 'R4, hipertrofia', 'Estenosis mitral', 'Normal en jóvenes'], ok: 1, por: 'Tremor cordis de Potain; el protodiastólico corresponde al R3.' },
        ],
        desarrollo: [
          { q: 'Describí el choque de la punta normal y sus alteraciones.', a: 'Ubicación, extensión, componentes, Pachón; cúpula, sostenido, breve amplio, resorte, desplazamiento, doble.' },
          { q: 'Enumerá los latidos patológicos y su causa.', a: 'Localizados (Dressler, Chávez, aneurisma aórtico y parietal) y universales (diagonal, invertido, sagital, transversal, diastólicos).' },
          { q: '¿Qué es un frémito y qué indica?', a: 'Soplo ≥ 4/6 palpable; valvulopatía orgánica o shunt I→D.' },
          { q: 'Componentes de la tetralogía de Fallot.', a: 'EP, CIV, aorta cabalgante, HVD.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 142–151 · Instituto Merlín, «Examen físico» · Baré-Califano, cap. 4.',
    },
    {
      tema: 'pulso-arterial',
      grupo: 'Pulsos y presión venosa',
      titulo: 'Semiología del pulso arterial',
      porque: [
        'El pulso es la **onda de presión** que genera cada sístole del VI y viaja por las arterias. Su **forma** refleja cómo eyecta el ventrículo y cómo es la válvula aórtica.',
        'Si la válvula aórtica está **estrecha**, la onda sale **pequeña y lenta** (parvus et tardus). Si **no cierra**, el ventrículo eyecta mucho volumen y la aorta se vacía hacia atrás: pulso **amplio y rápido** (magnus et celer).',
      ],
      bloques: [
        { t: 'def', text: 'Onda de presión y expansión que se transmite a las arterias desde el ventrículo izquierdo en cada sístole, percibida al palpar una arteria superficial.' },
        { t: 'paso', titulo: 'Técnica', text: '**Radial**: con **índice, medio y anular** (nunca el pulgar), muñeca levemente flexionada, comparando ambos lados. Pulsos a explorar: temporal, **carotídeo** (de a uno), humeral, radial, femoral, poplíteo, tibial posterior y pedio.' },
        {
          t: 'cuadro',
          titulo: 'Qué se analiza: AFRATIFS',
          head: ['', 'Normal', 'Alterado'],
          filas: [
            ['**A**rteria', 'Lisa, blanda, recta', 'Dura, en cuerda o «tráquea de pollo» (aterosclerosis)'],
            ['**F**recuencia', '**60–100** lpm', 'Taquifigmia > 100 · bradifigmia < 60 · **déficit de pulso**'],
            ['**R**itmo', 'Regular (salvo arritmia respiratoria: más rápido en inspiración)', 'Irregular: **fibrilación auricular**, extrasístoles; bigeminado'],
            ['**A**mplitud', 'Normal', '**Magnus** (insuficiencia aórtica) · **parvus** (estenosis aórtica)'],
            ['**T**ensión', 'Normal', 'Duro (HTA) · blando (hipotensión)'],
            ['**I**gualdad', 'Ondas iguales', '**Paradójico** · **alternante**'],
            ['**F**orma', 'Ascenso rápido, descenso lento', '**Celer** (rápido) · **tardus** (lento) · **bisferiens** (doble onda)'],
            ['**S**imetría', 'Iguales de ambos lados', 'Asimetría: obstrucción arterial, disección'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Pulsos patológicos',
          head: ['Pulso', 'Cómo es', 'Pensar en'],
          filas: [
            ['**Saltón** o de Corrigan (magnus et celer)', 'Amplio, sube y cae rápido; «martillo de agua»', '**Insuficiencia aórtica**'],
            ['**Parvus et tardus**', 'Pequeño y lento en subir', '**Estenosis aórtica** grave'],
            ['**Bisferiens**', 'Doble onda en la sístole', 'Insuficiencia aórtica grave (doble lesión)'],
            ['**Paradójico** (Kussmaul)', 'Disminuye **> 10 mmHg en la inspiración**', '**Taponamiento cardíaco**, pericarditis constrictiva, asma grave'],
            ['**Alternante** (Traube)', 'Una onda fuerte, una débil, con ritmo regular', '**Insuficiencia ventricular izquierda**'],
            ['**Dícroto**', 'Doble onda por onda dícrota exagerada', 'Fiebre (tifoidea)'],
          ],
        },
        { t: 'maniobras', ids: ['pulso-radial-afratif', 'martillo-de-agua'] },
      ],
      oral: '«El pulso arterial es la onda de presión que genera cada sístole del ventrículo izquierdo. Se palpa con índice, medio y anular, en la radial y en los demás pulsos, comparando ambos lados. Analizo con AFRATIFS: anatomía de la arteria, frecuencia —normal 60 a 100—, ritmo, amplitud, tensión, igualdad, forma y simetría. Los pulsos patológicos más importantes son el saltón o de Corrigan, amplio y rápido, de la insuficiencia aórtica; el parvus et tardus, pequeño y lento, de la estenosis aórtica; el paradójico, que disminuye más de 10 milímetros en la inspiración, del taponamiento cardíaco; y el alternante, de la insuficiencia ventricular izquierda.»',
      repreguntas: [
        { q: '¿Qué es el pulso paradójico y cuándo aparece?', a: 'Una caída de más de 10 mmHg de la sistólica en la inspiración (exageración de lo normal): taponamiento, pericarditis constrictiva, asma grave.' },
        { q: '¿Qué pulso tiene la estenosis aórtica?', a: 'Parvus et tardus: pequeño y de ascenso lento.' },
        { q: '¿Qué es el déficit de pulso?', a: 'Más latidos auscultados que pulsaciones palpadas: algunas sístoles no llegan a la periferia (fibrilación auricular, extrasístoles).' },
      ],
      practica: {
        choice: [
          { q: 'Pulso parvus et tardus:', opciones: ['Insuficiencia aórtica', 'Estenosis aórtica', 'Taponamiento', 'Fiebre'], ok: 1, por: 'Saltón (magnus et celer) en la insuficiencia aórtica.' },
          { q: 'Pulso paradójico:', opciones: ['Ondas alternadas fuertes y débiles', 'Caída > 10 mmHg de la sistólica en la inspiración', 'Doble onda sistólica', 'Más latidos que pulsos'], ok: 1, por: 'Taponamiento, pericarditis constrictiva, asma grave.' },
          { q: 'Pulso alternante:', opciones: ['Fibrilación auricular', 'Insuficiencia del VI', 'Fiebre tifoidea', 'Estenosis mitral'], ok: 1, por: 'Ritmo regular con ondas de distinta amplitud.' },
        ],
        desarrollo: [
          { q: 'Qué analizás en el pulso arterial (AFRATIFS).', a: 'Arteria, frecuencia, ritmo, amplitud, tensión, igualdad, forma, simetría.' },
          { q: 'Nombrá los pulsos patológicos y su causa.', a: 'Saltón, parvus et tardus, bisferiens, paradójico, alternante, dícroto.' },
          { q: '¿Qué es el déficit de pulso?', a: 'Más latidos auscultados que pulsos: FA, extrasístoles.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 163–168 · Instituto Merlín, «Pulso arterial y venoso» · Baré-Califano, cap. 6 · Argente-Álvarez, cap. 29.',
    },
    {
      tema: 'pulso-venoso',
      grupo: 'Pulsos y presión venosa',
      titulo: 'Semiología del pulso venoso',
      porque: [
        'Las yugulares no tienen válvulas y están pegadas a la **aurícula derecha**: lo que pasa en el corazón derecho se ve en el cuello. La **altura** de la columna dice la **presión venosa**; las **ondas**, el ciclo de la aurícula.',
        'Si el corazón derecho no evacua la sangre (insuficiencia derecha, taponamiento), la columna sube: **ingurgitación yugular**.',
      ],
      bloques: [
        { t: 'paso', titulo: 'Técnica', text: 'Decúbito dorsal con la cabecera a **30–45°**, cabeza levemente rotada al lado opuesto, luz tangencial. Se mira la **yugular interna** (y externa). La altura del menisco por encima del ángulo de Louis estima la presión venosa (normal **8–12 cm H2O**).' },
        {
          t: 'cuadro',
          titulo: 'Ondas del pulso venoso',
          head: ['Onda', 'Qué es', 'Alteración'],
          filas: [
            ['**a**', '**Contracción auricular** (antes de R1)', '**Gigante**: estenosis tricuspídea, hipertensión pulmonar · **en cañón**: bloqueo AV completo · **ausente**: **fibrilación auricular**'],
            ['**c**', 'Cierre de la tricúspide (poco visible)', '—'],
            ['**x** (valle)', 'Descenso: relajación auricular', 'Profundo en el taponamiento'],
            ['**v**', 'Llenado de la aurícula con la tricúspide cerrada', '**Gigante**: **insuficiencia tricuspídea**'],
            ['**y** (valle)', 'Apertura de la tricúspide, vaciado auricular', 'Profundo y rápido en la pericarditis constrictiva'],
          ],
        },
        {
          t: 'paso',
          titulo: 'Maniobras y signos',
          items: [
            '**Reflujo hepatoyugular**: presionar el **hipocondrio derecho** firme 10 s mirando la yugular: es positivo si **se ingurgita y se mantiene** (insuficiencia cardíaca derecha).',
            '**Signo de Kussmaul**: la yugular **se ingurgita en la inspiración** en vez de colapsarse (pericarditis constrictiva, taponamiento).',
            'Ingurgitación **sin latidos** y bilateral: obstrucción de la **vena cava superior** (edema en esclavina).',
          ],
        },
        { t: 'ojo', text: 'Cómo distinguirlo del pulso **carotídeo**: el venoso **no se palpa**, tiene **dos o tres ondas** por latido, **cambia con la posición y la respiración** y **desaparece al comprimir** la base del cuello.' },
        { t: 'maniobras', ids: ['presion-venosa-lewis', 'pulso-venoso-yugular'] },
        {
          t: 'cuadro',
          titulo: 'Pulso y presión: venosos vs arteriales — pregunta de la Dra. Rocha',
          head: ['', 'Venoso (yugular)', 'Arterial (carotídeo)'],
          filas: [
            ['Qué refleja', 'Presión y ciclo de la **aurícula derecha**', 'Eyección del **VI**'],
            ['Palpación', '**No se palpa**', '**Se palpa**'],
            ['Ondas', '**2–3 por latido** (a, v; c poco visible), ondulante', '**1**, brusca'],
            ['Con la posición', 'Baja al sentar al paciente', 'No cambia'],
            ['Con la respiración', '**Desciende en la inspiración**', 'No cambia (salvo pulso paradójico)'],
            ['Compresión de la base del cuello', '**Desaparece**', 'No se modifica'],
            ['Presión', '**PVC 8–12 cm H2O** (Ortega): altura del menisco desde el **eje flebostático de Burch** (4.º EIC); si supera el **plano de Lewis** (horizontal por el ángulo esternal), hipertensión venosa', '**Presión arterial** 120/80 (manguito, Korotkoff)'],
          ],
        },
        { t: 'paso', titulo: 'Presión venosa periférica y alteraciones (Ortega p. 171–172)', items: ['**Von Recklinghausen**: un brazo sobre el abdomen y el otro en el plano de la cama; normal: colapsadas las del brazo elevado e ingurgitadas las del otro; ambas ingurgitadas = presión aumentada; ambas colapsadas = disminuida.', '**Hipotensión venosa**: shock hipovolémico, depleción salina.', '**Hipertensión venosa** sostenida: **IC derecha**, **taponamiento**, **pericarditis constrictiva**, valvulopatía tricuspídea, shock cardiogénico; transitoria con el ejercicio, la **compresión hepática** (Pasteur-Rondot) o la elevación de los MMII (Azoulay).'] },
        { t: 'final', docente: VEGA, q: 'Pulso venoso. Ingurgitación yugular: describir el reflujo hepatoyugular.', a: 'El **pulso venoso** son las ondulaciones de la **yugular interna** que traducen el ciclo de la **aurícula derecha**: onda **a** (contracción auricular), **c**, valle **x**, onda **v** (llenado auricular) y valle **y**. Se examina con el paciente a **30–45°**, cabeza rotada al lado opuesto y luz tangencial. **Ingurgitación yugular**: la columna supera el **plano de Lewis** por hipertensión venosa (IC derecha, taponamiento, constrictiva). **Reflujo hepatoyugular**: con el paciente a 45°, comprimir **firme y sostenido el hipocondrio derecho ~10 s** respirando normal, mirando la yugular; es **positivo** si la yugular **se ingurgita y se mantiene** mientras dura la compresión → el **corazón derecho no puede recibir** el retorno aumentado (**IC derecha**). Es criterio **mayor** de Framingham.' },
        { t: 'final', docente: ROCHA, q: 'Pulso y presión venosa y arterial: diferenciar uno de otro.', a: 'Ver el cuadro: el venoso **no se palpa**, tiene **dos o tres ondas**, cambia con la **posición** y la **respiración** y **desaparece al comprimir** la base del cuello; el arterial se palpa, es una sola onda y no cambia. La **presión venosa** se estima por la altura de la columna yugular (normal **8–12 cm H2O**); la **arterial**, con el esfigmomanómetro.' },
      ],
      oral: '«El pulso venoso refleja la actividad de la aurícula derecha y se examina en la yugular interna, con el paciente a 30 a 45 grados. Evalúo la presión venosa, por la altura de la columna —normal 8 a 12 centímetros de agua—, y las ondas: la onda a, contracción auricular, que es gigante en la estenosis tricuspídea o la hipertensión pulmonar, en cañón en el bloqueo AV completo y desaparece en la fibrilación auricular; el valle x; la onda v, llenado auricular, gigante en la insuficiencia tricuspídea; y el valle y. Hago el reflujo hepatoyugular, comprimiendo el hipocondrio derecho, positivo en la insuficiencia cardíaca derecha, y busco el signo de Kussmaul, la ingurgitación inspiratoria de la pericarditis constrictiva. Se diferencia del pulso carotídeo porque no se palpa, tiene varias ondas y varía con la posición y la respiración.»',
      repreguntas: [
        { q: '¿Qué onda desaparece en la fibrilación auricular y por qué?', a: 'La onda a: la aurícula no se contrae.' },
        { q: '¿Qué es el reflujo hepatoyugular?', a: 'Ingurgitación yugular sostenida al comprimir el hígado: el corazón derecho no puede recibir el volumen extra (insuficiencia derecha).' },
        { q: '¿Qué es el signo de Kussmaul?', a: 'Ingurgitación yugular en la inspiración (normalmente colapsa): pericarditis constrictiva o taponamiento.' },
      ],
      practica: {
        choice: [
          { q: 'El pulso venoso yugular, a diferencia del carotídeo:', opciones: ['Se palpa mejor', 'Desaparece al comprimir la base del cuello', 'Tiene una sola onda', 'No cambia con la posición'], ok: 1, por: 'También baja en la inspiración y al sentar al paciente.' },
          { q: 'Onda v gigante:', opciones: ['Estenosis tricuspídea', 'Insuficiencia tricuspídea', 'Fibrilación auricular', 'Bloqueo AV completo'], ok: 1, por: 'Onda a gigante: estenosis tricuspídea, HTP; a en cañón: BAV completo.' },
          { q: 'Reflujo hepatoyugular positivo:', opciones: ['La yugular baja al comprimir el hígado', 'La yugular sube y se mantiene durante la compresión', 'Hígado pulsátil', 'Dolor en hipocondrio'], ok: 1, por: 'IC derecha; criterio mayor de Framingham.' },
          { q: 'Presión venosa central normal (Ortega):', opciones: ['2–4 cm H2O', '8–12 cm H2O', '16–20 cm H2O', '> 20 cm H2O'], ok: 1, por: 'Framingham usa PVC > 16 cm H2O.' },
        ],
        desarrollo: [
          { q: 'Técnica del examen del pulso venoso y sus ondas.', a: '30–45°, yugular interna, luz tangencial; a, c, x, v, y.' },
          { q: 'Describí el reflujo hepatoyugular.', a: 'Compresión sostenida del hipocondrio derecho, la yugular sube y se mantiene: IC derecha.' },
          { q: 'Diferenciá pulso venoso y arterial.', a: 'Palpable, ondas, posición, respiración, compresión.' },
          { q: 'Causas de ingurgitación yugular.', a: 'IC derecha, taponamiento, constrictiva, tricuspídea; sin latidos: obstrucción de la cava superior.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 171–175 · Instituto Merlín, «Pulso arterial y venoso» · Argente-Álvarez, cap. 29-4.',
    },
    {
      tema: 'ruidos-r1r2',
      grupo: 'Auscultación',
      titulo: 'Ruidos cardíacos 1 y 2',
      porque: [
        'Los ruidos son el **cierre de las válvulas**: **R1** = cierre de las **auriculoventriculares** (mitral y tricúspide) al empezar la **sístole**; **R2** = cierre de las **sigmoideas** (aórtica y pulmonar) al empezar la **diástole**.',
        'Si la válvula queda **muy abierta** al momento de cerrar (estenosis mitral), se cierra «de un portazo»: R1 **intenso**. Si **no cierra bien** (insuficiencia mitral), R1 **débil**.',
      ],
      bloques: [
        {
          t: 'cuadro',
          titulo: 'R1 y R2',
          head: ['', 'R1 («tum»)', 'R2 («ta»)'],
          filas: [
            ['Origen', 'Cierre **mitral y tricúspide**', 'Cierre **aórtico y pulmonar** (A2 antes que P2)'],
            ['Marca', 'Comienzo de la **sístole**', 'Comienzo de la **diástole**'],
            ['Dónde se oye mejor', '**Punta** (foco mitral)', '**Base** (focos aórtico y pulmonar)'],
            ['Tono', 'Más **grave** y largo', 'Más **agudo** y breve'],
            ['Pulso', '**Coincide con el pulso carotídeo**', 'Después del pulso'],
          ],
        },
        { t: 'paso', titulo: 'Silencios', text: '**Pequeño silencio** (entre R1 y R2) = **sístole** · **gran silencio** (entre R2 y el siguiente R1) = **diástole**.' },
        {
          t: 'cuadro',
          titulo: 'Alteraciones',
          head: ['', 'Aumentado', 'Disminuido'],
          filas: [
            ['**R1**', '**Estenosis mitral**, estados hipercinéticos; **en cañón** intermitente: bloqueo AV completo; variable: fibrilación auricular', '**Insuficiencia mitral**, mala contracción (infarto), derrame pericárdico, enfisema'],
            ['**R2**', 'A2: **HTA**; P2: **hipertensión pulmonar**', '**Estenosis aórtica** (válvula rígida)'],
          ],
        },
        {
          t: 'paso',
          titulo: 'Desdoblamiento del R2',
          items: [
            '**Fisiológico**: en la **inspiración** se separan A2 y P2 (llega más sangre al VD y la pulmonar cierra más tarde); en espiración se funden.',
            '**Amplio**: bloqueo de rama derecha. **Fijo** (no cambia con la respiración): **comunicación interauricular**. **Paradójico** (se desdobla en espiración): bloqueo de rama izquierda, estenosis aórtica.',
          ],
        },
        { t: 'maniobras', ids: ['auscultacion-r1-r2', 'clics-chasquido'] },
        { t: 'final', docente: VEGA, q: '¿Cómo está el segundo ruido en la estenosis aórtica? Desdoblamiento del segundo ruido.', a: 'En la **estenosis aórtica** el **R2 está disminuido** (la válvula rígida y calcificada casi no cierra con ruido: **A2 débil o ausente**) y, en la grave, el desdoblamiento es **paradójico**: la eyección del VI se prolonga, **A2 cae después de P2** y se separan en la **espiración**. **Desdoblamiento**: el R2 tiene dos componentes, **A2** y **P2**. **Fisiológico**: en la **inspiración** llega más sangre al VD y la pulmonar cierra más tarde (se separan); en espiración se funden. **Amplio**: bloqueo de rama derecha, estenosis pulmonar. **Fijo** (no varía con la respiración): **CIA**. **Paradójico** (en espiración): **bloqueo de rama izquierda**, **estenosis aórtica**.' },
      ],
      oral: '«El primer ruido es el cierre de las válvulas auriculoventriculares, mitral y tricúspide; marca el comienzo de la sístole, se oye mejor en la punta, es más grave y coincide con el pulso carotídeo. El segundo es el cierre de las sigmoideas, aórtica y pulmonar; marca el comienzo de la diástole, se oye mejor en la base y es más agudo. Entre ambos está el pequeño silencio, la sístole, y después el gran silencio, la diástole. El R1 está aumentado en la estenosis mitral y disminuido en la insuficiencia mitral; el R2 está aumentado en la hipertensión arterial o pulmonar y disminuido en la estenosis aórtica. El R2 se desdobla fisiológicamente en la inspiración; el desdoblamiento fijo sugiere una comunicación interauricular y el paradójico, un bloqueo de rama izquierda.»',
      repreguntas: [
        { q: '¿Cómo identificás el R1 si la frecuencia es alta?', a: 'Palpando el pulso carotídeo: el R1 coincide con él.' },
        { q: '¿Por qué el R1 es intenso en la estenosis mitral?', a: 'Porque las valvas quedan muy abiertas al final de la diástole y se cierran de golpe, «como un portazo».' },
        { q: '¿Por qué se desdobla el R2 en la inspiración?', a: 'Aumenta el retorno al ventrículo derecho, su sístole se prolonga y la pulmonar cierra más tarde.' },
      ],
      practica: {
        choice: [
          { q: 'Desdoblamiento fijo del R2:', opciones: ['Bloqueo de rama izquierda', 'Comunicación interauricular', 'Normal en jóvenes', 'Estenosis mitral'], ok: 1, por: 'No varía con la respiración.' },
          { q: 'En la estenosis aórtica el R2:', opciones: ['Está aumentado', 'Está disminuido y puede desdoblarse paradójicamente', 'Es normal', 'Se desdobla fijo'], ok: 1, por: 'A2 débil por la válvula rígida; eyección prolongada.' },
          { q: 'R1 intenso:', opciones: ['Insuficiencia mitral', 'Estenosis mitral', 'Derrame pericárdico', 'Enfisema'], ok: 1, por: 'Las valvas cierran «de un portazo».' },
        ],
        desarrollo: [
          { q: 'Origen y características de R1 y R2.', a: 'Cierre AV / sigmoideas; punta / base; grave / agudo; coincide con el pulso.' },
          { q: 'Tipos de desdoblamiento del R2.', a: 'Fisiológico, amplio, fijo, paradójico.' },
          { q: 'Causas de R1 y R2 aumentados y disminuidos.', a: 'Ver el cuadro de alteraciones.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 147 y 152–154 · Instituto Merlín, «Examen físico» · Argente-Álvarez, cap. 29.',
    },
    {
      tema: 'ruidos-r3r4',
      grupo: 'Auscultación',
      titulo: 'Ruidos cardíacos 3 y 4',
      porque: [
        '**R3**: al abrirse la mitral entra sangre rápido y el ventrículo **frena bruscamente** al distenderse. Si llega **mucho volumen** a un ventrículo **dilatado**, vibra: R3 (sobrecarga de **volumen**, insuficiencia cardíaca).',
        '**R4**: al final de la diástole la **aurícula se contrae** contra un ventrículo **rígido** que no se deja llenar: R4 (hipertrofia, HTA, isquemia). Por eso **no hay R4 en la fibrilación auricular**.',
      ],
      bloques: [
        {
          t: 'cuadro',
          titulo: 'R3 vs R4',
          head: ['', 'R3', 'R4'],
          filas: [
            ['Momento', '**Protodiástole** (después del R2)', '**Telediástole** (presístole, antes del R1)'],
            ['Mecanismo', '**Llenado rápido** en un ventrículo dilatado', '**Contracción auricular** contra un ventrículo rígido'],
            ['Normal', 'Sí en **niños y jóvenes**, estados hipercinéticos', '**Casi siempre patológico**'],
            ['Patológico en', '**Insuficiencia cardíaca**, insuficiencia mitral (sobrecarga de volumen)', '**HTA**, estenosis aórtica, **hipertrofia**, cardiopatía isquémica'],
            ['Cómo oírlo', '**Campana**, en la **punta**, **Pachón**', '**Campana**, en la punta, Pachón'],
            ['Ritmo', '**Galope protodiastólico**', '**Galope presistólico**'],
          ],
        },
        { t: 'ojo', text: 'El R4 depende de la **contracción auricular**: **no existe en la fibrilación auricular**. Ambos son **graves**: se oyen con la **campana** apoyada suavemente.' },
        { t: 'maniobras', ids: ['auscultacion-r3-r4'] },
        { t: 'final', docente: VEGA, q: 'Características de R3 y R4.', a: '**R3**: **protodiastólico** (después del R2), por el **llenado rápido** de un ventrículo **dilatado** que frena bruscamente; **grave**, en la **punta**, con **campana**, en **Pachón**; normal en **niños, jóvenes** y estados hipercinéticos; patológico en la **insuficiencia cardíaca** y la **insuficiencia mitral** (sobrecarga de volumen) → **galope protodiastólico**; es criterio mayor de Framingham. **R4**: **presistólico** (antes del R1), por la **contracción auricular** contra un ventrículo **rígido**; casi siempre **patológico**: **HTA**, **estenosis aórtica**, hipertrofia, **isquemia** → **galope presistólico**. **No existe en la fibrilación auricular.** Su equivalente palpable es el **doble choque de la punta** (tremor cordis de Potain).' },
      ],
      oral: '«El tercer ruido aparece en la protodiástole, después del segundo, por el llenado ventricular rápido en un ventrículo dilatado; es normal en niños y jóvenes y en estados hipercinéticos, y patológico en la insuficiencia cardíaca y la insuficiencia mitral, como galope protodiastólico. El cuarto ruido aparece en la telediástole, antes del primero, por la contracción auricular contra un ventrículo rígido; casi siempre es patológico, en la hipertensión, la estenosis aórtica, la hipertrofia o la isquemia, y no existe en la fibrilación auricular. Ambos son graves y se oyen con la campana en la punta, en posición de Pachón.»',
      repreguntas: [
        { q: '¿Por qué no hay R4 en la fibrilación auricular?', a: 'Porque el R4 se produce por la contracción auricular, que en la fibrilación no existe.' },
        { q: '¿Qué significa un R3 en un adulto?', a: 'Sobrecarga de volumen en un ventrículo dilatado: insuficiencia cardíaca, insuficiencia mitral.' },
        { q: '¿Con qué parte del estetoscopio los buscás?', a: 'Con la campana, apoyada suavemente: son de baja frecuencia.' },
      ],
      practica: {
        choice: [
          { q: 'R4:', opciones: ['Protodiastólico, ventrículo dilatado', 'Presistólico, contracción auricular contra ventrículo rígido', 'Normal en niños', 'Presente en la fibrilación auricular'], ok: 1, por: 'No existe en la FA.' },
          { q: 'R3 patológico:', opciones: ['HTA', 'Insuficiencia cardíaca', 'Estenosis aórtica', 'Isquemia aguda'], ok: 1, por: 'Sobrecarga de volumen en un ventrículo dilatado.' },
          { q: 'Se auscultan mejor con:', opciones: ['Membrana, foco aórtico', 'Campana, punta, Pachón', 'Membrana, paciente sentado', 'Campana, foco pulmonar'], ok: 1, por: 'Son de baja frecuencia.' },
        ],
        desarrollo: [
          { q: 'Compará R3 y R4.', a: 'Momento, mecanismo, normal/patológico, causas, galope.' },
          { q: '¿Por qué no hay R4 en la FA?', a: 'Porque depende de la contracción auricular.' },
          { q: '¿Qué es un ritmo de galope?', a: 'Un ritmo en tres tiempos por R3 o R4 en un corazón taquicárdico.' },
        ],
      },
      fuentes: 'Apunte de Ortega, p. 147 · Instituto Merlín, «Examen físico» · Argente-Álvarez, cap. 29.',
    },
    {
      tema: 'soplos',
      grupo: 'Auscultación',
      titulo: 'Soplos cardíacos',
      porque: [
        'Un soplo es **sangre turbulenta**: pasa por un **orificio estrecho** (estenosis), **vuelve hacia atrás** (insuficiencia) o hay **mucho flujo** por un orificio normal (anemia, fiebre: soplo funcional).',
        'El **momento** dice qué válvula falla: en la **sístole** la sangre sale por las sigmoideas (estenosis aórtica) o vuelve por las AV (insuficiencia mitral); en la **diástole** entra por las AV (estenosis mitral) o vuelve por las sigmoideas (insuficiencia aórtica).',
      ],
      bloques: [
        { t: 'def', text: 'Ruido producido por el **flujo turbulento** de la sangre en el corazón o los grandes vasos, de mayor duración que un ruido cardíaco.' },
        {
          t: 'cuadro',
          titulo: 'Cómo se describe un soplo',
          head: ['Carácter', 'Qué digo'],
          filas: [
            ['**Momento**', '**Sistólico** (entre R1 y R2), **diastólico** (después de R2) o **continuo**'],
            ['**Foco**', 'Dónde es más intenso'],
            ['**Irradiación**', 'Hacia dónde se propaga (cuello, axila)'],
            ['**Intensidad**', '**1/6** (dudoso) a **6/6** (se oye sin apoyar el estetoscopio); desde **4/6** se acompaña de **frémito**'],
            ['**Forma**', 'Romboidal (eyectivo), en meseta (holosistólico), decreciente'],
            ['**Timbre**', 'Rudo, aspirativo, musical'],
            ['**Variación**', 'Con la respiración (los derechos aumentan en inspiración: **Rivero-Carvallo**), la posición, maniobras'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Los cuatro soplos clave',
          head: ['Valvulopatía', 'Momento', 'Foco e irradiación', 'Características'],
          filas: [
            ['**Estenosis aórtica**', '**Sistólico** eyectivo', 'Aórtico → **cuello** (carótidas)', 'Romboidal, rudo'],
            ['**Insuficiencia mitral**', '**Sistólico** (holosistólico)', 'Mitral → **axila**', 'En meseta, regurgitante'],
            ['**Estenosis mitral**', '**Diastólico**', 'Mitral (localizado)', '**Rolido** grave, con **chasquido de apertura** y R1 intenso; campana, Pachón'],
            ['**Insuficiencia aórtica**', '**Diastólico**', 'Aórtico y **accesorio aórtico** (Erb)', '**Aspirativo**, decreciente; sentado inclinado (Azoulay)'],
          ],
        },
        { t: 'ojo', text: '**Soplo inocente o funcional**: **sistólico**, suave (≤ 2/6), sin frémito, sin irradiación ni otros hallazgos; en niños, embarazo, fiebre, anemia. **Todo soplo diastólico es patológico.**' },
        { t: 'maniobras', ids: ['soplos-auscultacion', 'rivero-carvallo', 'fremitos'] },
        { t: 'paso', titulo: 'Maniobras que modifican los soplos (Ortega)', items: ['**Rivero-Carvallo**: inspiración profunda → más retorno al corazón derecho → **aumentan los soplos derechos** (insuficiencia tricuspídea, estenosis pulmonar); diferencia la IT de la IM y la EP de la EAo.', '**Valsalva**: esfuerzo como para defecar **con la glotis cerrada** → sube la presión intratorácica, **baja el retorno venoso** y el volumen sistólico (la mayoría de los soplos disminuyen); al soltar, vuelve primero el retorno a las **cavidades derechas** y después se normalizan las izquierdas.', '**Ejercicio**: acentúa los soplos (aumenta el flujo).'] },
        { t: 'final', docente: ROCHA, q: 'Semiología del soplo.', a: 'Definición (flujo turbulento por estenosis, regurgitación o hiperflujo) y descripción ordenada: **momento** (sistólico, diastólico, continuo), **foco** de máxima intensidad, **irradiación**, **intensidad** (1/6 a 6/6; ≥ 4/6 con **frémito**), **forma** (romboidal, en meseta, decreciente), **timbre** (rudo, aspirativo, rolido) y **variación** con respiración, posición y maniobras (Rivero-Carvallo, Valsalva). Cerrar con **inocente vs orgánico**: todo diastólico es patológico.' },
        { t: 'final', docente: ORTEGA, q: 'Maniobra de Valsalva.', a: 'Se pide al paciente que haga **fuerza como para defecar con la glotis cerrada**. Aumenta la **presión intratorácica**, **disminuye el retorno venoso** y el volumen sistólico; al soltar, el retorno aumenta primero hacia las **cavidades derechas** y luego se normaliza el llenado izquierdo. Se usa para modificar los soplos y estudiar su origen.' },
      ],
      oral: '«Un soplo es un ruido producido por el flujo turbulento de la sangre: cuando pasa por un orificio estrecho, cuando vuelve hacia atrás por una válvula que no cierra o cuando hay hiperflujo. Se describe por su momento —sistólico, diastólico o continuo—, foco, irradiación, intensidad de 1 a 6 sobre 6, forma, timbre y variación con la respiración y la posición. Los clave son: el sistólico eyectivo de la estenosis aórtica, en el foco aórtico irradiado al cuello; el holosistólico de la insuficiencia mitral, en la punta irradiado a la axila; el diastólico de la estenosis mitral, un rolido grave con chasquido de apertura; y el diastólico aspirativo de la insuficiencia aórtica, en el foco accesorio. Los soplos inocentes son sistólicos y suaves; todo soplo diastólico es patológico.»',
      repreguntas: [
        { q: '¿Qué soplo se irradia al cuello y cuál a la axila?', a: 'Al cuello, el de la estenosis aórtica; a la axila, el de la insuficiencia mitral.' },
        { q: '¿Qué significa un soplo diastólico?', a: 'Siempre es patológico: estenosis mitral o insuficiencia aórtica.' },
        { q: '¿Qué es el signo de Rivero-Carvallo?', a: 'Los soplos de las válvulas derechas aumentan en la inspiración (más retorno al corazón derecho).' },
        { q: '¿Desde qué intensidad hay frémito?', a: 'Desde 4/6.' },
      ],
      practica: {
        choice: [
          { q: 'Desde qué intensidad hay frémito:', opciones: ['2/6', '3/6', '4/6', '6/6'], ok: 2, por: '3/6 es moderado sin frémito.' },
          { q: 'Soplo que aumenta con la inspiración profunda:', opciones: ['Insuficiencia mitral', 'Insuficiencia tricuspídea', 'Estenosis aórtica', 'Insuficiencia aórtica'], ok: 1, por: 'Rivero-Carvallo: soplos derechos.' },
          { q: 'Siempre patológico:', opciones: ['Soplo sistólico 2/6 en un niño', 'Soplo diastólico', 'Soplo en el embarazo', 'Soplo sistólico con fiebre'], ok: 1, por: 'El inocente es sistólico, suave, sin frémito.' },
          { q: 'Soplo sistólico que irradia a la axila:', opciones: ['Estenosis aórtica', 'Insuficiencia mitral', 'Estenosis mitral', 'Insuficiencia aórtica'], ok: 1, por: 'La estenosis aórtica irradia al cuello.' },
        ],
        desarrollo: [
          { q: 'Cómo describís un soplo.', a: 'Momento, foco, irradiación, intensidad, forma, timbre, variación.' },
          { q: 'Los cuatro soplos valvulares clave.', a: 'EAo, IM sistólicos; EM, IAo diastólicos (ver cuadro).' },
          { q: 'Explicá Rivero-Carvallo y Valsalva.', a: 'Inspiración ↑ derechos; Valsalva ↓ retorno.' },
          { q: 'Soplo inocente vs orgánico.', a: 'Sistólico, suave, sin frémito ni irradiación ni otros hallazgos.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 155–162 · Instituto Merlín, «Soplos» y «Valvulopatías» · Argente-Álvarez, cap. 29-5.',
    },
  ],
  noOlvidar: [
    { q: 'Choque de la punta', a: '5.º espacio intercostal izquierdo, línea hemiclavicular, ≤ 2 cm; desplazado abajo y afuera = VI grande.' },
    { q: 'Focos', a: 'Aórtico 2.º EID · pulmonar 2.º EII · accesorio aórtico 3.º EII · tricuspídeo xifoides · mitral punta.' },
    { q: 'AFRATIFS', a: 'Arteria, Frecuencia, Ritmo, Amplitud, Tensión, Igualdad, Forma, Simetría.' },
    { q: 'Pulsos clave', a: 'Saltón/Corrigan: insuficiencia aórtica · parvus et tardus: estenosis aórtica · paradójico: taponamiento · alternante: IVI.' },
    { q: 'Pulso paradójico', a: 'Caída > 10 mmHg de la sistólica en inspiración.' },
    { q: 'Ondas del pulso venoso', a: 'a (contracción auricular; no hay en FA; cañón en BAV completo) · x · v (gigante en insuficiencia tricuspídea) · y.' },
    { q: 'Reflujo hepatoyugular y Kussmaul', a: 'Reflujo: IC derecha. Kussmaul (ingurgitación inspiratoria): pericarditis constrictiva.' },
    { q: 'R1 y R2', a: 'R1: cierre AV, punta, con el pulso. R2: cierre sigmoideo, base. Pequeño silencio = sístole.' },
    { q: 'Desdoblamiento del R2', a: 'Fisiológico en inspiración · fijo: CIA · paradójico: bloqueo de rama izquierda.' },
    { q: 'R3 vs R4', a: 'R3: llenado rápido, ventrículo dilatado (IC). R4: contracción auricular, ventrículo rígido (HTA); no hay en FA.' },
    { q: 'Soplos', a: 'EAo sistólico → cuello · IM sistólico → axila · EM diastólico (rolido, chasquido) · IAo diastólico aspirativo (Erb).' },
    { q: 'Inocente', a: 'Sistólico, suave, sin frémito. Todo diastólico es patológico.' },
  ],
};

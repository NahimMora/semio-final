import type { ApunteUnidad } from './tipos';

const ROCHA = 'Dra. Rocha';
const ORTEGA = 'Dr. Ortega';

/*
 * Signos y síntomas generales — apunte para el oral.
 * Base: apunte de Ortega (Dolor pp. 2–4 · Disnea pp. 5–7 · Cianosis pp. 8–9 · Edema pp. 18–20 · Fiebre pp. 21–23) y Merlín
 * («Dolor», «Disnea cardíaca», «Signos vitales»), contrastados con Argente cap. 8–12 (Dolor desde p. 61).
 */
export const apunte: ApunteUnidad = {
  unidad: 'signos',
  temas: [
    /* ═════════ DOLOR ═════════ */
    {
      tema: 'dolor',
      grupo: 'Dolor y fiebre',
      titulo: 'Dolor',
      porque: [
        'El **nociceptor** (terminación libre) capta el estímulo → **1.ª neurona** en el ganglio de la raíz posterior → en el asta dorsal libera **sustancia P y glutamato** → la 2.ª neurona **cruza** y sube por la **vía espinotalámica** → tálamo → corteza.',
        'Dos cables: las fibras **Aδ** (mielínicas, rápidas) dan el dolor **somático**: agudo, punzante, bien localizado. Las **C** (amielínicas, lentas) dan el **visceral**: sordo, vago, tardío, mal localizado.',
        'El **referido** se explica por **convergencia**: la víscera y la piel del mismo segmento llegan a la misma neurona del asta dorsal, y el cerebro lo proyecta a la piel.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Sensación **molesta o aflictiva** de una parte del cuerpo, por causa interior o exterior, asociada a un **daño tisular real o potencial**. Es **subjetiva** y funciona como **mecanismo de defensa**.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología: cómo se conduce', items: ['El **nociceptor** (terminación libre) capta el estímulo → **1.ª neurona** en el ganglio de la raíz posterior → en el asta dorsal libera **sustancia P y glutamato** → la 2.ª neurona **cruza** y sube por la **vía espinotalámica** → tálamo → corteza.', 'Fibras **Aδ** (mielínicas, rápidas): dolor **somático**, agudo, bien localizado · fibras **C** (amielínicas, lentas): dolor **visceral**, sordo, mal localizado.', 'El **referido** se explica por **convergencia**: la víscera y la piel del mismo segmento llegan a la misma neurona del asta dorsal, y el cerebro lo proyecta a la piel.'] },
        { t: 'sec', n: 4, titulo: 'Clínica: cómo se interroga' },
        {
          t: 'cuadro',
          titulo: 'Cómo se interroga: ALICIA (+ desencadenantes y acompañantes)',
          head: ['', 'Qué pregunto'],
          filas: [
            ['**A**ntigüedad', '¿Desde cuándo? **Agudo** (minutos a 4 semanas, con hiperactividad simpática) · subagudo (hasta 4 meses) · **crónico** (> 4 meses).'],
            ['**L**ocalización', '¿Dónde? Que lo señale con un dedo (somático) o con la mano (visceral).'],
            ['**I**rradiación', '¿Se corre? Cólico renal → genitales; angina → brazo izquierdo y mandíbula; pancreatitis → en cinturón.'],
            ['**C**arácter', '¿Cómo es? Ver el cuadro de abajo.'],
            ['**I**ntensidad', 'Escala del **0 al 10**; caritas en niños; leve, moderado, intenso.'],
            ['**A**tenuantes y agravantes', 'Qué lo alivia o lo empeora (posición, comidas, fármacos). Además: **desencadenantes** y **síntomas acompañantes**.'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Carácter del dolor',
          head: ['Carácter', 'Como si…', 'Ejemplo'],
          filas: [
            ['**Opresivo** (constrictivo)', 'le apretaran', 'Angina, infarto'],
            ['**Urente** (quemante)', 'le quemara', 'Úlcera, herpes zóster'],
            ['**Cólico**', 'retorcijón que va y viene', 'Cólico biliar, renal, intestinal'],
            ['**Transfixiante**', 'lo atravesara', 'Pancreatitis aguda'],
            ['**Pulsátil**', 'latiera', 'Absceso, forúnculo'],
            ['**Punzante** (lancinante)', 'puntada', 'Pleuritis, neumonía'],
            ['**Gravativo**', 'peso', 'Hepatomegalia'],
            ['**Terebrante**', 'taladro', 'Dolor dental'],
            ['**Desgarrante**', 'se rompiera', 'Aneurisma disecante'],
            ['**Fulgurante**', 'descarga eléctrica', 'Neuralgia, polineuritis'],
          ],
        },
        {
          t: 'clave',
          titulo: 'Términos',
          items: [
            '**Alodinia**: dolor ante un estímulo que normalmente **no** duele.',
            '**Hiperalgesia**: umbral **bajo**: un estímulo doloroso duele más.',
            '**Hiperpatía**: umbral **alto**, pero una vez superado el dolor es máximo.',
            '**Analgesia**: no duele ante un estímulo doloroso · **hipoalgesia**: duele menos · **neuralgia**: dolor en el territorio de un nervio.',
          ],
        },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Tipo', 'Fibras y origen', 'Cómo es', 'Mecanismo / ejemplo'],
          filas: [
            ['**Somático**', 'Aδ · piel (superficial), músculo, hueso, articulación (profundo)', 'Agudo, punzante, **bien localizado**, empieza y termina rápido', 'Traumatismo, temperatura extrema, inflamación'],
            ['**Visceral**', 'C · órganos internos', 'Sordo, **vago**, tardío, **mal localizado**, con síntomas autonómicos (náuseas, sudoración)', '**Distensión** (cólico), **isquemia**, inflamación'],
            ['**Referido**', 'Convergencia en el asta dorsal', 'Se siente en piel **alejada** del órgano', 'Infarto inferior → epigastrio; vesícula → hombro derecho'],
            ['**Neuropático**', 'Lesión del propio sistema nervioso', 'Crónico, quemante, **sin estímulo** externo; no responde a AINE', 'Dolor fantasma, talámico, polineuritis'],
            ['**Psicógeno**', 'Sin lesión demostrable', 'Esporádico, se relaciona con perturbaciones mentales', 'Hipocondría, neurosis'],
          ],
        },
      ],
      oral: '«El dolor es una sensación molesta o aflictiva de una parte del cuerpo, por causa interna o externa, asociada a un daño tisular real o potencial; es subjetivo y cumple una función de defensa. Se conduce desde el nociceptor por fibras A delta, rápidas, que dan el dolor somático, agudo y bien localizado, y por fibras C, lentas, que dan el visceral, sordo y mal localizado; la segunda neurona cruza y sube por la vía espinotalámica hasta el tálamo y la corteza. Se clasifica en somático, visceral, referido —por convergencia en el asta dorsal—, neuropático y psicógeno. Para interrogarlo uso ALICIA: antigüedad, localización, irradiación, carácter, intensidad, y atenuantes o agravantes, y además pregunto desencadenantes y síntomas acompañantes.»',
      repreguntas: [
        { q: '¿Por qué el dolor visceral se localiza mal?', a: 'Porque va por fibras C, lentas, con pocas terminaciones y por vías multisinápticas; además las vísceras se originan en la línea media y arrastran su inervación.' },
        { q: '¿Qué es el dolor referido? Dame un ejemplo.', a: 'Dolor que se siente en piel alejada del órgano porque la víscera y ese dermatoma convergen en la misma neurona del asta dorsal. El infarto inferior duele en el epigastrio.' },
        { q: '¿Qué diferencia al dolor neuropático?', a: 'Nace de la lesión del sistema nervioso, persiste sin estímulo, es crónico, no responde a AINE y se acompaña de alodinia o hiperpatía.' },
        { q: '¿Cuándo es crónico?', a: 'Cuando dura más de 4 meses (agudo hasta 4 semanas).' },
      ],
      practica: {
        choice: [
          { q: 'El dolor visceral es:', opciones: ['Bien localizado y punzante', 'Sordo, vago y mal localizado', 'Siempre referido al hombro', 'Superficial'], ok: 1, por: 'El parietal (somático) es bien localizado.' },
          { q: 'ALICIA: la «C» es:', opciones: ['Comienzo', 'Carácter', 'Causa', 'Cronología'], ok: 1, por: 'Antigüedad, Localización, Irradiación, Carácter, Intensidad, Atenuantes y agravantes.' },
          { q: 'El dolor crónico se considera:', opciones: ['Solo un síntoma', 'Una enfermedad', 'Siempre psicógeno', 'Siempre visceral'], ok: 1, por: 'Marcelo: el agudo es síntoma, el crónico enfermedad.' },
        ],
        desarrollo: [
          { q: 'Definí el dolor y clasificalo.', a: 'Definición IASP; agudo/crónico; somático, visceral, referido, neuropático, psicógeno.' },
          { q: 'Cómo interrogás un dolor.', a: 'ALICIA + desencadenantes y acompañantes.' },
          { q: 'Explicá el dolor referido.', a: 'Convergencia de aferencias viscerales y somáticas en el mismo segmento medular.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Dolor», pp. 2–4 · Instituto Merlín, «Dolor» · Argente-Álvarez, cap. 8 (pp. 61–72).',
    },

    /* ═════════ FIEBRE ═════════ */
    {
      tema: 'fiebre',
      grupo: 'Dolor y fiebre',
      titulo: 'Fiebre',
      porque: [
        'Un **pirógeno exógeno** (germen, toxina) activa macrófagos y monocitos → liberan **pirógenos endógenos** (IL-1, IL-6, TNF) → en el hipotálamo anterior inducen **PGE2** → sube el **termostato** (punto de ajuste).',
        'Con el termostato más alto, el cuerpo «siente frío»: **escalofríos**, vasoconstricción y abrigo hasta llegar al nuevo valor. Cuando el estímulo cede, el termostato baja: **sudoración** y vasodilatación.',
        'En la **hipertermia** el termostato está normal: el cuerpo produce o recibe más calor del que puede disipar. Por eso **los antitérmicos no sirven**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Elevación **regulada** de la temperatura corporal por encima de lo normal, por **reprogramación del centro termorregulador del hipotálamo** mediada por citocinas ante un estímulo pirogénico.' },
        {
          t: 'clave',
          titulo: 'Valores',
          items: [
            'Normal: bucal **36,8 ± 0,4 °C**; rectal ≈ 0,5 °C más; axilar más baja.',
            'Fiebre: **> 37,2 °C a la mañana** o **> 37,7 °C a la tarde** (ritmo circadiano).',
            'Febrícula 37–37,5 · leve 37,5–38 · moderada 38–39 · alta > 39 · **hiperpirexia > 41,5 °C**.',
            '**Hipotermia** < 35 °C (central).',
          ],
        },
        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Causas', text: '**Infecciones** (las más frecuentes), **neoplasias** (linfomas, leucemias, tumor renal), **colagenopatías** y vasculitis, **fármacos**, trombosis y TEP, necrosis tisular (infarto), hemólisis, endocrinas (tirotoxicosis).' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología', items: ['Un **pirógeno exógeno** (germen, toxina) activa macrófagos y monocitos → liberan **pirógenos endógenos** (IL-1, IL-6, TNF) → en el hipotálamo anterior inducen **PGE2** → sube el **termostato** (punto de ajuste).', 'Con el termostato más alto el cuerpo «siente frío»: **escalofríos**, vasoconstricción y abrigo hasta llegar al nuevo valor. Cuando el estímulo cede, el termostato baja: **sudoración** y vasodilatación.', 'En la **hipertermia** el termostato está normal: el cuerpo produce o recibe más calor del que puede disipar. Por eso **los antitérmicos no sirven**.'] },
        {
          t: 'cuadro',
          titulo: 'Fiebre vs hipertermia',
          head: ['', 'Fiebre', 'Hipertermia'],
          filas: [
            ['Termostato', '**Elevado** (pirógenos, PGE2)', '**Normal**'],
            ['Mecanismo', 'El cuerpo genera y conserva calor a propósito', 'Exceso de producción o falla en disipar calor, o daño del centro'],
            ['Ejemplos', 'Infecciones, neoplasias, colagenopatías, fármacos', 'Golpe de calor, ejercicio intenso, tirotoxicosis, síndrome neuroléptico maligno'],
            ['Antitérmicos', 'Sirven', '**No sirven**: enfriamiento físico'],
          ],
        },
        { t: 'sec', n: 4 },
        {
          t: 'paso',
          titulo: 'Etapas',
          ordenada: true,
          items: [
            '**Ascenso**: frío, **escalofríos**, piloerección, vasoconstricción (piel pálida y fría).',
            '**Fastigio** (meseta): calor, facies rubicunda, sed, taquicardia, cefalea, mialgias.',
            '**Descenso**: **en crisis** (brusco, con sudoración: neumonía) o **en lisis** (gradual: fiebre tifoidea).',
          ],
        },
        { t: 'ojo', text: '**Síndrome febril** no es solo la temperatura: se acompaña de taquicardia (≈ 10 lpm por grado), taquipnea, escalofríos, sed, oliguria, anorexia, astenia y cefalea. Excepción: la fiebre tifoidea da **bradicardia relativa**.' },
        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Cómo la mido', text: '**Termómetro** en axila seca (3–5 minutos), boca o recto (la rectal es ≈ 0,5 °C más alta); registrar la hora, porque la temperatura es **más baja a la mañana** y más alta a la tarde. Buscar el **foco**: piel, fauces, oídos, pulmón, abdomen, orina, articulaciones, soplos (endocarditis).' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Curvas térmicas',
          head: ['Tipo', 'Cómo es', 'Ejemplo'],
          filas: [
            ['**Continua**', 'Siempre alta; oscila **< 1 °C** por día', 'Neumonía, fiebre tifoidea'],
            ['**Remitente**', 'Oscila **> 1 °C** pero **nunca vuelve a lo normal**', 'Supuraciones, bronconeumonía'],
            ['**Intermitente** (séptica, héctica)', 'Picos que **vuelven a lo normal** cada día', 'Abscesos, TBC miliar, sepsis'],
            ['**Recurrente**', 'Días de fiebre alternando con **días sin fiebre**', 'Paludismo (terciana, cuartana), Pel-Ebstein (Hodgkin), en dromedario'],
          ],
        },
        {
          t: 'paso',
          titulo: 'Fiebre de origen desconocido',
          text: '**≥ 38,3 °C** en varias tomas · más de **3 semanas** · sin diagnóstico tras **una semana de estudio** internado. Causas: **infecciones** (TBC, endocarditis), **neoplasias** (linfomas), **colagenopatías**.',
        },
      ],
      oral: '«La fiebre es una elevación regulada de la temperatura por encima de lo normal, por reprogramación del centro termorregulador del hipotálamo. Un pirógeno exógeno activa a los macrófagos, que liberan pirógenos endógenos —interleucina 1, 6 y TNF—; en el hipotálamo se produce prostaglandina E2 y sube el punto de ajuste. Se considera fiebre más de 37,2 a la mañana o 37,7 a la tarde. Tiene tres etapas: ascenso con escalofríos, fastigio y descenso, en crisis o en lisis. Por su curva puede ser continua, remitente, intermitente o recurrente. Se diferencia de la hipertermia, donde el termostato es normal y falla la pérdida de calor, por eso no responde a antitérmicos.»',
      repreguntas: [
        { q: '¿Por qué el paciente tiene escalofríos si tiene fiebre?', a: 'Porque el termostato subió: con la temperatura todavía por debajo del nuevo valor, el cuerpo genera calor temblando y cierra los vasos de la piel.' },
        { q: '¿Qué diferencia hay entre remitente e intermitente?', a: 'En la remitente la temperatura oscila pero nunca vuelve a lo normal; en la intermitente vuelve a lo normal cada día.' },
        { q: '¿Qué es la fiebre de origen desconocido?', a: '≥ 38,3 °C durante más de 3 semanas sin diagnóstico tras una semana de estudio internado.' },
      ],
      practica: {
        choice: [
          { q: 'Fiebre vs hipertermia:', opciones: ['En la fiebre el punto de ajuste no cambia', 'En la fiebre sube el punto de ajuste hipotalámico; en la hipertermia no', 'Son lo mismo', 'La hipertermia responde a antitérmicos'], ok: 1, por: 'Marcelo: en la hipertermia el centro regulador no cambia.' },
          { q: 'Por cada grado de fiebre la FC sube ≈:', opciones: ['5 lpm', '10 lpm', '20 lpm', 'No cambia'], ok: 1, por: 'La bradicardia relativa (tifoidea) rompe esa regla.' },
        ],
        desarrollo: [
          { q: 'Definí fiebre y explicá sus etapas.', a: 'Ascenso (escalofríos), fastigio, defervescencia (crisis o lisis).' },
          { q: 'Curvas térmicas y ejemplos.', a: 'Continua, remitente, intermitente, recurrente (ver el cuadro, con ejemplos).' },
          { q: '¿Qué es la fiebre de origen desconocido?', a: 'Ver criterios del cuadro.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Fiebre», pp. 21–23 · Argente-Álvarez, cap. 9 (taquicardia de 10 lpm por grado, bradicardia relativa).',
    },

    /* ═════════ DISNEA ═════════ */
    {
      tema: 'disnea',
      grupo: 'Disnea y cianosis',
      titulo: 'Disnea',
      porque: [
        'Aparece cuando el **trabajo respiratorio** que hace falta supera lo que el paciente percibe como normal: o necesita **ventilar más**, o le cuesta **mover el aire**, o le cuesta **expandir** el pulmón, o los **músculos** no alcanzan.',
        '**Ortopnea**: acostado vuelve sangre de las piernas al tórax → **congestión pulmonar** (insuficiencia cardíaca izquierda) y el diafragma sube. Sentado mejora.',
        '**Disnea paroxística nocturna**: de noche se reabsorbe el edema de las piernas → aumenta el volumen → la presión capilar pulmonar sube y lo **despierta** con falta de aire.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Sensación **subjetiva** de falta de aire: respiración **consciente, desagradable y trabajosa**. Componente subjetivo (lo que siente) y objetivo (uso de músculos accesorios, taquipnea, tiraje).' },
        { t: 'sec', n: 2, titulo: 'Causas y mecanismos' },
        {
          t: 'cuadro',
          titulo: 'Mecanismos (causas)',
          head: ['Mecanismo', 'Ejemplos'],
          filas: [
            ['↑ **Requerimientos** ventilatorios', 'Ejercicio, hipoxemia, acidosis (Kussmaul), anemia, TEP'],
            ['↑ **Resistencia** de la vía aérea', 'Asma, EPOC, cuerpo extraño'],
            ['↓ **Distensibilidad** del pulmón o del tórax', 'Edema de pulmón, fibrosis, derrame, neumotórax, cifoescoliosis'],
            ['Falla **neuromuscular**', 'Miastenia, Guillain-Barré, lesión medular'],
            ['**Psicógena**', 'Ansiedad, pánico (hiperventilación → hipocapnia)'],
          ],
        },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología', items: ['Aparece cuando el **trabajo respiratorio** que hace falta supera lo que el paciente percibe como normal: necesita **ventilar más**, le cuesta **mover el aire**, le cuesta **expandir** el pulmón o los **músculos** no alcanzan.', '**Ortopnea**: acostado vuelve sangre de las piernas al tórax → **congestión pulmonar** (IC izquierda) y el diafragma sube. Sentado mejora.', '**Disnea paroxística nocturna**: de noche se reabsorbe el edema de las piernas → aumenta el volumen → sube la presión capilar pulmonar y lo **despierta** con falta de aire.'] },
        { t: 'sec', n: 5, titulo: 'Examen: qué miro' },
        {
          t: 'cuadro',
          titulo: 'Ritmos respiratorios patológicos',
          head: ['Ritmo', 'Cómo es', 'Cuándo'],
          filas: [
            ['**Cheyne-Stokes**', 'Respiraciones que crecen y decrecen en amplitud y terminan en **apnea**', 'IC grave, lesiones neurológicas'],
            ['**Biot**', 'Respiraciones **irregulares** con apneas de duración variable', 'Daño bulbar, meningitis'],
            ['**Kussmaul**', 'Respiraciones **amplias, profundas** y regulares', '**Acidosis metabólica** (cetoacidosis, uremia)'],
          ],
        },
        { t: 'ojo', text: 'La **frecuencia respiratoria normal** varía según el texto: Merlín 12–16, Califano 16–20, el apunte de Ortega 16–24 rpm. En el oral decí **12 a 20** y aclará que el límite cambia según la fuente. **Taquipnea** es FR aumentada; **disnea** es la sensación: un paciente puede estar taquipneico sin disnea.' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Según', 'Tipos'],
          filas: [
            ['**Forma**', '**Aguda** (minutos a horas: neumotórax, TEP, asma, edema agudo de pulmón) · **crónica** (semanas a meses: EPOC, IC, anemia, obesidad)'],
            ['**Clase funcional**', '**I** grandes esfuerzos · **II** medianos (caminar) · **III** pequeños (vestirse) · **IV** en reposo'],
            ['**Posición**', '**Ortopnea** (acostado: IC izquierda) · **trepopnea** (decúbito lateral: derrame) · **platipnea** (de pie, mejora acostado: síndrome hepatopulmonar)'],
            ['**Momento**', '**Disnea paroxística nocturna**: lo despierta, mejora sentado (IC). Con sibilancias: **asma cardíaca**'],
            ['**Tiempo respiratorio**', '**Inspiratoria** (obstrucción alta: estridor o cornaje, tiraje) · **espiratoria** (asma, EPOC)'],
          ],
        },
        { t: 'ojo', text: 'Clase funcional: el apunte de Ortega agrega un grado **V** (edema agudo de pulmón, según Hodara). La clasificación de la **NYHA** tiene **cuatro** clases: es la que conviene decir.' },
        {
          t: 'cuadro',
          titulo: 'Clasificación de la disnea según Ortega (pp. 5–6) — pregunta de la Dra. Rocha',
          head: ['Según', 'Tipos'],
          filas: [
            ['**1. Modo** de presentación', '**Gradual** (EPOC: la tos precede a la disnea; intersticial) · **brusco** (neumotórax, crisis asmática, neumonía, TEP) · **progresivo** (cardiopatía isquémica) · **paroxístico nocturno** (IC aguda, EAP: la disnea precede a la tos; **asma cardíaco**)'],
            ['**2. Forma** (tiempo)', '**Aguda**: minutos a horas, urgencia (ansiedad, asma, trauma, TEP, neumotórax, EAP, distrés, cuerpo extraño) · **crónica**: semanas a meses, consulta programada (EPOC, IC, intersticial, obesidad, neuromuscular, anemia)'],
            ['**3. Clase funcional**', '**De esfuerzo** (la más temprana y frecuente) · **de reposo** (EAP, TEP, neumotórax) · **paroxística nocturna**'],
            ['**4. Grado**', '**I** grandes esfuerzos (correr) · **II** medianos (caminar) · **III** pequeños (peinarse, vestirse) · **IV** en reposo · **V** edema agudo de pulmón (Hodara)'],
            ['**5. Tipo** (tiempo respiratorio)', '**Inspiratoria**: obstrucción alta → **estridor** (niño) o **cornaje** (adulto) y **tiraje** · **espiratoria**: asma, EPOC'],
            ['**Posición**', '**Ortopnea** · **trepopnea** (decúbito lateral: derrame) · **platipnea** (de pie, con ortodesoxia: mixoma de AI, síndrome hepatopulmonar)'],
          ],
        },
        { t: 'sec', n: 9 },
        { t: 'final', docente: ROCHA, q: 'Clasificación de la disnea.', a: 'Empezar por la **definición** (sensación subjetiva de falta de aire, respiración consciente, desagradable y trabajosa) y clasificar según Ortega: por **modo** (gradual, brusco, progresivo, paroxístico nocturno), **forma** (aguda: minutos a horas; crónica: semanas a meses), **clase funcional** (de esfuerzo, de reposo, DPN), **grado** (I a IV según el esfuerzo; Hodara agrega V: EAP), **tipo** (inspiratoria con estridor/cornaje y tiraje; espiratoria) y **posición** (ortopnea, trepopnea, platipnea). Dar un ejemplo de cada una.' },
      ],
      oral: '«La disnea es la sensación subjetiva de falta de aire, una respiración consciente, desagradable y trabajosa; tiene un componente subjetivo y uno objetivo, como el uso de músculos accesorios. Se produce por aumento de los requerimientos ventilatorios, aumento de la resistencia de la vía aérea, disminución de la distensibilidad del pulmón o la caja torácica, falla neuromuscular o causas psicógenas. Se clasifica por su forma en aguda o crónica; por clase funcional de I a IV según el esfuerzo que la desencadena; y por la posición: ortopnea, típica de la insuficiencia cardíaca izquierda, trepopnea en el derrame y platipnea. La disnea paroxística nocturna despierta al paciente y mejora sentado. Según el tiempo respiratorio puede ser inspiratoria, por obstrucción alta, o espiratoria, como en el asma.»',
      repreguntas: [
        { q: '¿Por qué el cardíaco tiene ortopnea?', a: 'Acostado aumenta el retorno venoso al tórax y sube la presión capilar pulmonar en un ventrículo izquierdo que no lo puede manejar: congestión.' },
        { q: '¿Qué es el asma cardíaca?', a: 'Disnea paroxística nocturna con sibilancias, por edema de la pared bronquial en la insuficiencia cardíaca izquierda.' },
        { q: '¿Qué es la respiración de Kussmaul y por qué ocurre?', a: 'Respiraciones amplias y profundas en la acidosis metabólica: el cuerpo elimina CO2 para compensar el pH.' },
        { q: '¿Disnea inspiratoria o espiratoria en el asma?', a: 'Espiratoria: el bronquio se cierra en la espiración y el aire queda atrapado.' },
      ],
      practica: {
        choice: [
          { q: 'Trepopnea:', opciones: ['Disnea acostado boca arriba', 'Disnea en decúbito lateral (derrame)', 'Disnea de pie que mejora acostado', 'Disnea nocturna'], ok: 1, por: 'Platipnea: de pie, mejora acostado.' },
          { q: 'Disnea grado III (Ortega):', opciones: ['Al correr', 'Al caminar', 'Al vestirse o peinarse', 'En reposo'], ok: 2, por: 'IV en reposo; V (Hodara) edema agudo de pulmón.' },
          { q: 'Disnea inspiratoria con cornaje y tiraje:', opciones: ['Asma', 'Obstrucción de la vía aérea superior', 'EPOC', 'Neumonía'], ok: 1, por: 'Estridor en el niño, cornaje en el adulto.' },
          { q: 'En la EPOC, en el modo de presentación:', opciones: ['La disnea precede a la tos', 'La tos precede a la disnea', 'Comienzo brusco', 'Paroxística nocturna'], ok: 1, por: 'En la IC (EAP) la disnea precede a la tos.' },
        ],
        desarrollo: [
          { q: 'Definí y clasificá la disnea.', a: 'Definición + 5 criterios de Ortega + posición.' },
          { q: 'Mecanismos de la disnea.', a: 'Requerimientos, resistencia, distensibilidad, neuromuscular, psicógena.' },
          { q: 'Explicá ortopnea y DPN.', a: 'Redistribución de volumen al tórax; reabsorción nocturna de edemas.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Disnea», pp. 5–7 · Instituto Merlín, «Disnea cardíaca» y «Signos vitales» · Califano, cap. 10 · Argente-Álvarez, cap. 10.',
    },

    /* ═════════ CIANOSIS ═════════ */
    {
      tema: 'cianosis',
      grupo: 'Disnea y cianosis',
      titulo: 'Cianosis',
      porque: [
        'El color azul lo da la **hemoglobina reducida** (sin oxígeno) en los capilares: se ve cuando supera **5 g/dL**. Por eso se busca donde la piel es fina y muy vascularizada: labios, lengua, lechos ungueales, orejas.',
        'Si la sangre **sale del pulmón** ya mal oxigenada (pulmón o corazón con cortocircuito), toda la sangre arterial está insaturada: cianosis **central**, que se ve también en la lengua.',
        'Si la sangre sale bien oxigenada pero **circula lento** por la periferia, los tejidos le sacan más oxígeno: cianosis **periférica**, en zonas frías y distales, sin tocar la lengua.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Coloración **azulada** de piel y mucosas por aumento de la **hemoglobina reducida** en sangre capilar, **≥ 5 g/dL**.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología', items: ['El azul lo da la **hemoglobina reducida** (sin oxígeno) en los capilares: se ve cuando supera **5 g/dL**. Se busca donde la piel es fina y muy vascularizada: labios, lengua, lechos ungueales, orejas.', 'Si la sangre **sale del pulmón** ya mal oxigenada (pulmón o cortocircuito), toda la sangre arterial está insaturada: cianosis **central**, que se ve también en la lengua.', 'Si sale bien oxigenada pero **circula lento** por la periferia, los tejidos le sacan más oxígeno: cianosis **periférica**, en zonas frías y distales, sin tocar la lengua.'] },
        { t: 'ojo', text: 'La anemia **dificulta** ver la cianosis (cuesta llegar a 5 g/dL de Hb reducida) y la poliglobulia la **facilita**.' },
        { t: 'sec', n: 6, titulo: 'Clasificación y causas' },
        {
          t: 'cuadro',
          titulo: 'Central vs periférica',
          head: ['', 'Central (caliente)', 'Periférica (fría)'],
          filas: [
            ['Causa', '**Desaturación arterial**: el problema está en el pulmón o en un cortocircuito', '**Flujo lento**: sangre arterial bien saturada, mayor extracción en los tejidos'],
            ['Dónde', 'Generalizada, **incluye mucosas** (lengua, labios)', 'Acral: manos, pies, orejas, nariz; **no** compromete la lengua'],
            ['Piel', '**Caliente**', '**Fría**'],
            ['Con oxígeno', '**Mejora**', 'No mejora'],
            ['Con calor o masaje', 'No mejora', '**Mejora**'],
            ['Asociados', 'Hipocratismo digital, poliglobulia (crónica)', '—'],
            ['Ejemplos', 'Neumonía, EPOC, asma grave; **metahemoglobinemia**', 'Generalizada: IC, shock. Localizada: trombosis, frío, Raynaud'],
          ],
        },
        { t: 'paso', titulo: 'Mixta', text: 'Central y periférica a la vez: **cortocircuitos de derecha a izquierda** (Fallot, Eisenmenger) o insuficiencia cardíaca con congestión pulmonar.' },
        { t: 'sec', n: 5 },
        {
          t: 'paso',
          titulo: 'Examen y diferencial',
          items: [
            'Inspección de cara, labios, **lengua**, manos, uñas; temperatura de la piel.',
            '**Vitropresión**: al presionar con un vidrio o el dedo, la cianosis **desaparece**; los pigmentos (**argiria**: sales de plata) **no**.',
            'Buscar **hipocratismo digital** (dedos en palillo de tambor, uñas en vidrio de reloj) en la hipoxemia crónica.',
          ],
        },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios', text: '**Oximetría de pulso** y **gases en sangre** (la central tiene la saturación arterial baja; la periférica, normal); prueba del **oxígeno al 100 %** (no corrige los cortocircuitos); **co-oximetría** si se sospecha metahemoglobina.' },
        { t: 'sec', n: 9 },
        { t: 'final', docente: ORTEGA, q: 'Cianosis: metahemoglobinemia. Pigmentación: argiria.', a: '**Metahemoglobinemia**: Ortega la ubica entre las causas de **cianosis central** por **alteración de la hemoglobina** (p. ej., ingesta de **nitratos**): el hierro oxidado no transporta oxígeno y la cianosis **no mejora con O2**. **Argiria**: depósito cutáneo de **sales de plata** por ingesta prolongada de medicamentos que la contienen (nitrato de plata); da color azulado que **no desaparece a la vitropresión** — es el **diagnóstico diferencial** de la cianosis, que sí desaparece.' },
      ],
      oral: '«La cianosis es la coloración azulada de piel y mucosas por aumento de la hemoglobina reducida en los capilares, por encima de 5 gramos por decilitro. Se clasifica en central, cuando la sangre arterial ya sale desaturada por una enfermedad pulmonar o un cortocircuito: es generalizada, caliente, compromete la lengua y mejora con oxígeno; y periférica, cuando la sangre arterial está bien saturada pero circula lento y los tejidos extraen más oxígeno: es acral, fría, no compromete la lengua y mejora con calor. La mixta combina ambas. Con la vitropresión la cianosis desaparece, a diferencia de la argiria.»',
      repreguntas: [
        { q: '¿Por qué un anémico grave puede no tener cianosis aunque esté hipoxémico?', a: 'Porque tiene poca hemoglobina total y es difícil llegar a 5 g/dL de hemoglobina reducida.' },
        { q: '¿Cómo diferenciás central de periférica en la cama?', a: 'Lengua y mucosas (solo en la central), temperatura (caliente vs fría) y respuesta al oxígeno o al calor.' },
        { q: '¿Qué es la metahemoglobinemia?', a: 'Oxidación del hierro de ferroso a férrico: la hemoglobina no entrega oxígeno; da cianosis central que no mejora con oxígeno (fármacos, nitritos).' },
      ],
      practica: {
        choice: [
          { q: 'Cianosis que mejora con calor y masaje:', opciones: ['Central', 'Periférica', 'Metahemoglobinemia', 'Argiria'], ok: 1, por: 'La central mejora con oxígeno.' },
          { q: 'Coloración azulada que no desaparece a la vitropresión:', opciones: ['Cianosis central', 'Argiria', 'Cianosis periférica', 'Mixta'], ok: 1, por: 'Pigmento (sales de plata).' },
          { q: 'Cianosis mixta típica:', opciones: ['Raynaud', 'Tetralogía de Fallot', 'Frío', 'Shock'], ok: 1, por: 'Cortocircuito derecha-izquierda.' },
        ],
        desarrollo: [
          { q: 'Definí cianosis y su mecanismo.', a: 'Hb reducida ≥ 5 g/dL en capilares.' },
          { q: 'Central vs periférica.', a: 'Causa, localización, temperatura, respuesta al O2 y al calor.' },
          { q: 'Diferencial de la cianosis.', a: 'Argiria (vitropresión), metahemoglobinemia.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Cianosis», pp. 8–9 · Argente-Álvarez, cap. 11.',
    },

    /* ═════════ EDEMA ═════════ */
    {
      tema: 'edema',
      grupo: 'Edema',
      titulo: 'Edema',
      porque: [
        'En el capilar, el agua **sale** empujada por la **presión hidrostática** y **vuelve** atraída por la **presión oncótica** (albúmina); lo que sobra lo saca la **linfa** (fuerzas de Starling).',
        'Hay edema si **sube la hidrostática** (insuficiencia cardíaca, trombosis), **baja la oncótica** (nefrótico, cirrosis, desnutrición), **aumenta la permeabilidad** (inflamación, alergia) o **falla el drenaje linfático**.',
        'Para que sea **generalizado** además el riñón tiene que **retener sodio y agua**: si no, el líquido se agotaría.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Acumulación excesiva de **líquido en el intersticio**, que el paciente refiere como «hinchazón». Si es generalizado y con líquido en las serosas (pleura, pericardio, peritoneo): **anasarca**.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología: fuerzas de Starling', items: ['En el capilar, el agua **sale** empujada por la **presión hidrostática** y **vuelve** atraída por la **presión oncótica** (albúmina); lo que sobra lo saca la **linfa**.', 'Hay edema si **sube la hidrostática** (insuficiencia cardíaca, trombosis), **baja la oncótica** (nefrótico, cirrosis, desnutrición), **aumenta la permeabilidad** (inflamación, alergia) o **falla el drenaje linfático**.', 'Para que sea **generalizado** además el riñón tiene que **retener sodio y agua**: si no, el líquido se agotaría.'] },
        { t: 'final', docente: ROCHA, q: 'Fisiología de las fuerzas de Starling: ¿dónde se producen?', a: 'En el **capilar** (microcirculación), entre el plasma y el **intersticio**. Empujan el líquido **hacia afuera** la **presión hidrostática capilar** (Argente: **35 mmHg en la rama arterial, 10 en la venosa**) y la oncótica intersticial; lo retienen **adentro** la **presión oncótica plasmática** (albúmina, **25 mmHg**) y la presión tisular (5 mmHg). En el **extremo arterial** predomina la **filtración** (+6 mmHg) y en el **extremo venoso** la **reabsorción** (−19 mmHg); el sobrante lo drena la **linfa**. Argente aclara que el esquema es simplificado: los intercambios ocurren a lo largo de todo el capilar. Hay **edema** cuando ↑ hidrostática, ↓ oncótica, ↑ **permeabilidad** o falla el **drenaje linfático**, y para que sea generalizado el riñón **retiene sodio y agua**.' },
        { t: 'sec', n: 2, titulo: 'Causas: los cuatro edemas' },
        {
          t: 'cuadro',
          titulo: 'Los cuatro edemas que se comparan',
          head: ['', 'Circulatorio (cardíaco)', 'Discrásico (renal, hepático)', 'Inflamatorio', 'Angioneurótico'],
          filas: [
            ['Mecanismo', '↑ presión **hidrostática**', '↓ presión **oncótica**', '↑ **permeabilidad**', '↑ **permeabilidad** (alergia)'],
            ['Dónde', '**Declive**: tobillos y piernas; sacro si está en cama; asciende', '**Cara, párpados**, zonas laxas, genitales', 'Donde está la inflamación', 'Cara, labios, glotis'],
            ['Cuándo', '**Vespertino**: empeora al final del día', '**Matinal**: al levantarse', 'Brusco', 'Brusco y fugaz'],
            ['Piel', '**Fría**, cianótica', 'Pálida, blanda', '**Caliente, roja, dolorosa**', 'Normal o rosada'],
            ['Fóvea', 'Sí', 'Sí (blando)', 'Dura', 'No'],
            ['Ejemplo', 'IC derecha, trombosis venosa', 'Síndrome nefrótico, cirrosis, desnutrición', 'Celulitis', 'Edema de Quincke'],
          ],
        },
        {
          t: 'paso',
          titulo: 'Otros que no dejan fóvea',
          items: ['**Linfedema**: duro, crónico, piel en cáscara de naranja (cirugía de mama, filariasis).', '**Mixedema**: hipotiroidismo; mucopolisacáridos, pretibial, piel seca y fría.'],
        },
        { t: 'sec', n: 5 },
        {
          t: 'paso',
          titulo: 'Examen físico',
          items: [
            '**Inspección**: aumento del diámetro, pérdida de los relieves (retromaleolar), piel tensa y brillante.',
            '**Signo de Godet (fóvea)**: presionar con el pulgar unos segundos contra un plano óseo (detrás del **maléolo interno**, tibia; **sacro** en el paciente en cama) y ver si queda la depresión.',
            '**Peso**: detecta el edema **oculto**, que todavía no deja fóvea.',
          ],
        },
        {
          t: 'clave',
          titulo: 'Graduación de la fóvea',
          items: ['**+** leve, desaparece enseguida · **++** ≈ 4 mm, ≈ 15 s · **+++** ≈ 6 mm, hasta 1 min · **++++** ≈ 1 cm, 3–5 min.', 'Por extensión: tobillo → rodilla → muslo y genitales → abdomen → **anasarca**.'],
        },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación del edema (Ortega pp. 18–19) — pregunta de la Dra. Rocha',
          head: ['Según', 'Tipos'],
          filas: [
            ['**Extensión**', '**Localizado** (alteración de Starling en una región: párpados, extremidad, **en esclavina** por compresión de la cava superior, lumbar en el postrado) · **generalizado** (con **retención renal de Na y agua**) → **anasarca** si hay líquido en las serosas'],
            ['**Mecanismo / tipo**', '**Circulatorio**, **discrásico**, **inflamatorio**, **angioneurótico** (cuadro de los cuatro)'],
            ['**Sin fóvea**', '**Oculto** (< 3–5 L: solo se detecta **pesando**) · **mixedema** (hipotiroidismo) · **linfedema** (Godet negativo) · lipedema (Godet mínimo) · mioedema (caquexia)'],
            ['**Extensión en sextos**', 'Maléolo interno **1/6** · tibia **2/6** · muslo **3/6** · genitales **4/6** · flancos (ascitis) **5/6** · anasarca **6/6**'],
            ['**Profundidad y duración** de la fóvea', 'Grado **I** leve, instantánea · **II** 4 mm, 15 s · **III** ~6 mm, hasta 1 min · **IV** ~1 cm, 3–5 min'],
            ['**Cruces**', '**X** hasta la rodilla · **XX** muslo y genitales · **XXX** flancos y abdomen · **XXXX** anasarca'],
          ],
        },
        { t: 'sec', n: 9 },
        { t: 'final', docente: ROCHA, q: 'Clasificación del edema y cómo se llama el signo.', a: 'Definición (exceso de líquido en el intersticio; generalizado con serosas: **anasarca**) → clasificación (cuadro): **localizado o generalizado**; por mecanismo **circulatorio, discrásico, inflamatorio, angioneurótico**; los que **no dejan fóvea** (oculto, mixedema, linfedema); y la graduación en **sextos**, en **grados** (profundidad y duración) o en **cruces**. El signo es el **signo de Godet o de la fóvea**: presionar con el pulgar unos segundos sobre un **plano óseo** (detrás del maléolo interno, cara anterior de la tibia, **sacro** en el postrado) y observar si queda la depresión.' },
      ],
      oral: '«El edema es la acumulación excesiva de líquido en el intersticio; generalizado y con líquido en las serosas se llama anasarca. Se produce por alteración de las fuerzas de Starling: aumento de la presión hidrostática, disminución de la oncótica, aumento de la permeabilidad capilar o falla del drenaje linfático, y para que sea generalizado hace falta que el riñón retenga sodio y agua. Se clasifica en circulatorio, por hidrostática, que es de declive, vespertino y frío, como en la insuficiencia cardíaca; discrásico, por baja oncótica, en párpados y matinal, como en el nefrótico; inflamatorio, caliente, rojo y doloroso; y angioneurótico, brusco, en la cara. Se explora con el signo de Godet o fóvea, presionando contra un plano óseo detrás del maléolo interno o en el sacro.»',
      repreguntas: [
        { q: '¿Por qué el edema cardíaco es vespertino y el renal matinal?', a: 'El cardíaco depende de la gravedad: se acumula en las piernas durante el día. El renal es por baja oncótica: de noche, acostado, se acumula en zonas laxas como los párpados.' },
        { q: '¿Dónde buscás edema en un paciente postrado?', a: 'En el sacro y la región lumbar, que son las zonas de declive en decúbito.' },
        { q: '¿Qué edemas no dejan fóvea?', a: 'El linfedema crónico y el mixedema.' },
      ],
      practica: {
        choice: [
          { q: 'Edema matinal en párpados:', opciones: ['Cardíaco', 'Discrásico (renal)', 'Inflamatorio', 'Linfedema'], ok: 1, por: 'El cardíaco es vespertino y de declive.' },
          { q: 'Edema 4/6 (sextos):', opciones: ['Hasta la tibia', 'Hasta el muslo', 'Hasta los genitales', 'Anasarca'], ok: 2, por: '5/6 flancos, 6/6 anasarca.' },
          { q: 'No deja fóvea:', opciones: ['Edema cardíaco', 'Mixedema', 'Edema nefrótico', 'Edema de la cirrosis'], ok: 1, por: 'Tampoco el linfedema ni el oculto.' },
          { q: 'En el extremo venoso del capilar predomina:', opciones: ['La filtración', 'La reabsorción', 'El drenaje linfático', 'Nada'], ok: 1, por: 'Argente: −19 mmHg.' },
        ],
        desarrollo: [
          { q: 'Explicá las fuerzas de Starling y los mecanismos del edema.', a: 'Hidrostática, oncótica, permeabilidad, linfa, retención renal.' },
          { q: 'Compará los cuatro edemas.', a: 'Circulatorio, discrásico, inflamatorio, angioneurótico.' },
          { q: 'Describí el signo de Godet y la graduación.', a: 'Técnica; sextos, grados, cruces.' },
          { q: 'Edemas sin fóvea.', a: 'Oculto, mixedema, linfedema.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Edema», pp. 18–20 · Argente-Álvarez, cap. 12.',
    },
  ],
  noOlvidar: [
    { q: 'Dolor: definición', a: 'Sensación molesta o aflictiva asociada a daño tisular real o potencial; subjetiva; función de defensa.' },
    { q: 'Somático vs visceral', a: 'Somático: Aδ, agudo, bien localizado. Visceral: C, sordo, mal localizado, con síntomas autonómicos.' },
    { q: 'ALICIA', a: 'Antigüedad, Localización, Irradiación, Carácter, Intensidad, Atenuantes/agravantes (+ desencadenantes y acompañantes).' },
    { q: 'Dolor crónico', a: 'Más de 4 meses (agudo: hasta 4 semanas).' },
    { q: 'Fiebre: valores', a: '> 37,2 °C matinal o > 37,7 °C vespertina; hiperpirexia > 41,5 °C.' },
    { q: 'Fiebre vs hipertermia', a: 'Fiebre: termostato alto (pirógenos, PGE2), sirven los antitérmicos. Hipertermia: termostato normal, no sirven.' },
    { q: 'Curvas térmicas', a: 'Continua (< 1 °C) · remitente (no vuelve a lo normal) · intermitente (vuelve a lo normal cada día) · recurrente (días sin fiebre).' },
    { q: 'FOD', a: '≥ 38,3 °C, > 3 semanas, sin diagnóstico tras 1 semana de estudio internado.' },
    { q: 'Disnea: mecanismos', a: '↑ requerimientos · ↑ resistencia · ↓ distensibilidad · neuromuscular · psicógena.' },
    { q: 'Ortopnea · trepopnea · platipnea', a: 'Acostado (IC izquierda) · decúbito lateral (derrame) · de pie (síndrome hepatopulmonar).' },
    { q: 'Cheyne-Stokes · Biot · Kussmaul', a: 'Crece-decrece-apnea · irregular con apneas · amplia y profunda (acidosis metabólica).' },
    { q: 'Cianosis', a: 'Hb reducida ≥ 5 g/dL. Central: caliente, con lengua, mejora con O2. Periférica: fría, acral, mejora con calor.' },
    { q: 'Edema: Starling', a: '↑ hidrostática · ↓ oncótica · ↑ permeabilidad · falla linfática; generalizado = + retención renal de Na y agua.' },
    { q: 'Edema cardíaco vs renal', a: 'Cardíaco: declive, vespertino, frío. Renal: párpados, matinal, blando y pálido.' },
  ],
};

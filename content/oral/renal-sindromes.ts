import type { ApunteUnidad } from './tipos';

/*
 * Síndromes renales e insuficiencia renal — apunte para el FINAL, en el orden de 9 pasos (reescrito el 03/12/2026).
 * Fuentes:
 *  - Apunte de Ortega: «Insuficiencia renal» pp. 429–439 (IRA, IRRP, IRC), «Síndrome nefrótico» y «Síndrome nefrítico» pp. 440–444.
 *  - Clases grabadas de Ortega (nefrítico; insuficiencia renal; pizarra de AEIOU).
 *  - Argente-Álvarez, cap. 48-1, 48-2 y 48-4. Manda ante contradicciones.
 *  - Pregunta real de final: Dr. De la Vega («cómo se ve la orina en el síndrome nefrótico»).
 * Los tratamientos no figuran en el apunte de la cátedra: están marcados como medidas generales de la bibliografía.
 */
const VEGA = 'Dr. De la Vega';

export const apunte: ApunteUnidad = {
  unidad: 'renal-sindromes',
  intro: {
    titulo: 'Nefrótico vs nefrítico',
    bloques: [
      {
        t: 'cuadro',
        head: ['', 'Síndrome nefrótico', 'Síndrome nefrítico'],
        filas: [
          ['**Qué falla**', 'El filtro deja pasar **proteínas** (↑ permeabilidad)', 'El capilar glomerular **se inflama y colapsa** (↓ filtrado)'],
          ['**Proteinuria**', '**> 3,5 g/24 h** (selectiva)', '< 3,5 g/24 h'],
          ['**Hematuria**', 'No (o mínima)', '**Sí**: dismórfica (> 20 %), acantocitos, **cilindros hemáticos**'],
          ['**Edema**', '**Intenso**, blando, frío, con fóvea → **anasarca**', 'Leve: **párpados y maléolos**'],
          ['**TA**', '**Normal o baja**', '**HTA** volumen-dependiente'],
          ['**Diuresis y función renal**', 'En general conservada; orina **espumosa**', '**Oliguria**, **hiperazoemia**; orina **oscura** «amarronada»'],
          ['**Sedimento**', '«**Nefrótico**»: cilindros grasos, **cuerpos ovales grasos**, «cruz de Malta»', '«**Nefrítico**»: hematíes dismórficos y **cilindros hemáticos** (patognomónicos)'],
          ['**Otros**', '**Hipoalbuminemia < 3**, **hiperlipidemia**, trombosis, infecciones', 'Antecedente reciente de **faringitis o impétigo**; **C3 ↓**, ASTO ↑'],
          ['**Causa típica**', 'Niño: **cambios mínimos** · adulto: **membranosa** · secundaria: **diabetes**', '**Glomerulonefritis postestreptocócica**'],
        ],
      },
      { t: 'ojo', text: 'Para separarlos en una frase: el **nefrótico pierde proteínas** (edema grande, sin hematuria ni HTA) y el **nefrítico sangra y retiene** (hematuria, HTA, oliguria, edema leve).' },
    ],
  },
  temas: [
    // ═══════════════════════ SÍNDROMES GLOMERULARES ═══════════════════════
    {
      tema: 'nefrotico',
      grupo: 'Síndromes glomerulares',
      titulo: 'Síndrome nefrótico',
      porque: [
        'El glomérulo deja escapar **proteínas** → **hipoalbuminemia** → baja la presión oncótica y, por Starling, el agua **sale al intersticio** (edema).',
        'Como baja el volumen dentro de los vasos, se activa el **SRAA**: el riñón **retiene sodio y agua**, que diluye más las proteínas y vuelve a salir al intersticio. Así se llega a la **anasarca**.',
        'Con la albúmina se pierden otras proteínas: **antitrombina III** (trombosis), **inmunoglobulinas y factor B** (infecciones), transferrina, proteínas transportadoras de vitamina D y de hormonas. La **hiperlipidemia** acompaña, pero su mecanismo todavía no se conoce (Ortega).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Conjunto de signos y síntomas por la alteración del glomérulo que **aumenta la permeabilidad del capilar glomerular a las proteínas**. Se define por: **edema**, **proteinuria > 3,5 g/24 h**, **hipoalbuminemia < 3 g/dl** e **hiperlipidemia** con o sin **lipiduria** (Ortega).' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Causas (Ortega p. 440)',
          head: ['', 'Ejemplos'],
          filas: [
            ['**Primarias** (solo el glomérulo)', '**Membranosa** (la más frecuente en el **adulto**) · **cambios mínimos** (la más frecuente en el **niño**) · **glomeruloesclerosis focal y segmentaria** (2.ª en ambas edades) · mesangiocapilar · rápidamente progresiva'],
            ['**Secundarias** (enfermedad sistémica)', '**Diabetes** (la **causa más frecuente** de todas) · **LES** (mujer joven), vasculitis · **amiloidosis** (la más frecuente en **> 75 años**) · infecciones (bacterianas, virales, parasitarias) · **neoplasias** (linfomas, mieloma, carcinomas) · **fármacos**: sales de oro, captopril, AINE, litio, rifampicina, penicilina, heroína'],
          ],
        },

        { t: 'sec', n: 3 },
        {
          t: 'procedimiento',
          titulo: 'Del glomérulo al edema',
          pasos: [
            'Daño glomerular → ↑ **permeabilidad** del capilar → **proteinuria** > 3,5 g/día (sobre todo albúmina).',
            '**Hipoalbuminemia** → ↓ **presión coloidosmótica** del plasma.',
            'Por **Starling**, el agua pasa del capilar al **intersticio** → **edema** e **hipovolemia** efectiva.',
            'La hipovolemia activa el **SRAA** → **retención de sodio y agua** en el túbulo → más dilución de las proteínas → más edema → **anasarca**.',
          ],
          interpreta: ['Pérdida de **antitrombina III** + hemoconcentración + ↑ fibrinógeno y factores V, VII, VIII y X → **hipercoagulabilidad**.', 'Pérdida de **IgG y factor B** del complemento → infecciones (sobre todo **neumococo**).', '**Dislipidemia**: ↑ colesterol total, LDL, VLDL, triglicéridos.'],
        },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Síntomas y signos (Ortega p. 441)', items: ['**Edema frío, blando, con fóvea**: empieza en los **tobillos** y progresa a la región **periorbitaria**; si se hace permanente, **facies abotagada** y **anasarca** con derrames en las serosas (pleural, pericárdico, **ascitis**) → disnea y distensión abdominal.', '**Orina espumosa** (por la proteinuria).', '**TA normal o baja**.', '**Xantomas y xantelasmas** (dislipidemia).', 'Uñas con **bandas blanquecinas transversales** por la hipoalbuminemia (**signo de Muehrcke**).'] },
        { t: 'final', docente: VEGA, q: '¿Cómo se ve la orina en el síndrome nefrótico?', a: 'Macroscópicamente **espumosa** (por las proteínas). En el laboratorio, **proteinuria > 3,5 g/24 h** de tipo glomerular (predominio de **albúmina**) y un «**sedimento nefrótico**»: **cilindros grasos**, **cuerpos ovales grasos**, gotas de grasa libre y células epiteliales cargadas de lípidos que con luz polarizada dan la imagen en «**cruz de Malta**» (**lipiduria**). Sin hematuria significativa ni cilindros hemáticos (eso sería nefrítico).' },

        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Qué busco', items: ['Edema con **signo de Godet** (fóvea) en miembros inferiores, sacro (si está en cama) y párpados.', 'Signos de **derrame pleural** (matidez, VV abolidas, MV ↓) y **ascitis** (matidez desplazable, onda líquida).', 'Xantelasmas, bandas de Muehrcke; **TA** (normal o baja).', 'Signos de la causa: retinopatía o polineuropatía (**diabetes**), rash o artritis (**LES**), macroglosia (amiloidosis), adenopatías (linfoma).'] },

        { t: 'sec', n: 6, titulo: 'Complicaciones (Ortega p. 442)' },
        {
          t: 'cuadro',
          head: ['Complicación', 'Por qué / cómo'],
          filas: [
            ['**Infecciones**', 'Líquido acumulado que se infecta; **hipogammaglobulinemia**; pérdida del **factor B** (neumococo); déficit de transferrina. **Peritonitis bacteriana espontánea** (niños), **celulitis**, ITU'],
            ['**Tromboembolias**', 'Hipercoagulabilidad (↓ **antitrombina III**). **Trombosis de la vena renal** (8–20 %: dolor en el flanco y hematuria), iliaca, femoral; coronarias y cerebrales'],
            ['**Aterogénesis**', 'Hiperlipidemia: riesgo de muerte coronaria **× 5**'],
            ['Balance nitrogenado negativo', 'Pérdida de masa muscular (10–20 %)'],
            ['**IRA**', 'NTA por hipovolemia grave (diuréticos, IECA, AINE); la más grave: **trombosis bilateral de las venas renales**'],
            ['**IRC**', 'Riesgo con la mayoría de las glomerulopatías persistentes, **salvo los cambios mínimos**'],
          ],
        },

        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Sospecha clínica', text: 'Paciente **joven, sin antecedentes**, con **edema facial o generalizado de rápido desarrollo** → pensar primero en síndrome nefrótico (Ortega).' },
        { t: 'valores', titulo: 'Laboratorio (Ortega p. 441)', filas: [['**Proteinuria de 24 h**', '**> 3,5 g**, glomerular, con predominio de albúmina'], ['**Proteinograma**', 'Proteínas totales < 6 g/dl, **albúmina < 3**; α2 y **β ↑**; γ normal o ↓ (si ↑ con componente monoclonal → secundario)'], ['**Lipidograma**', '↑ colesterol total, LDL, VLDL, TG'], ['**Orina**', 'Sedimento nefrótico: cilindros grasos, cuerpos ovales grasos, «cruz de Malta»'], ['Otros', '**VSG acelerada**, ↑ fibrinógeno, ↓ antitrombina III, hiponatremia (aldosterona)'], ['**Etiológico**', 'FAN, anti-DNA, ANCA, crioglobulinas, serologías **HBV, HCV, HIV**']] },
        { t: 'paso', titulo: 'Biopsia renal', items: ['Indicada en el **adulto** y en **niños > 10 años**.', 'En **niños < 10 años** sin hematuria ni otros datos: se empieza con **corticoides sin biopsia** (cambios mínimos).', 'No hace falta si la causa es muy probable: **amiloidosis** (biopsia de mucosa rectal, encía o grasa) o **diabetes** con retinopatía o polineuropatía.'] },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Medidas generales (bibliografía general; no figuran en el apunte de la cátedra)', items: ['**Restricción de sodio** y **diuréticos** con cuidado (riesgo de IRA por hipovolemia).', '**IECA o ARA II** para bajar la proteinuria; **estatinas** para la dislipidemia; anticoagulación si hay trombosis.', 'Tratar la causa: **corticoides** en los **cambios mínimos** (el niño responde muy bien), control de la diabetes, etc.'] },
      ],
      oral: '«El síndrome nefrótico es el aumento de la permeabilidad del capilar glomerular a las proteínas, que se define por edema, proteinuria mayor de 3,5 gramos en 24 horas, hipoalbuminemia menor de 3 gramos por decilitro e hiperlipidemia con lipiduria. Puede ser primario —membranosa en el adulto, cambios mínimos en el niño— o secundario, sobre todo a la diabetes, que es la causa más frecuente, y a la amiloidosis en el anciano. La pérdida de albúmina baja la presión oncótica, el agua pasa al intersticio, la hipovolemia activa el sistema renina-angiotensina-aldosterona y la retención de sodio y agua agrava el edema hasta la anasarca. Clínicamente hay edema blando, frío, con fóvea, que empieza en tobillos y párpados, orina espumosa y presión normal o baja. Lo confirmo con la proteinuria de 24 horas, el proteinograma, el lipidograma y el sedimento con cuerpos ovales grasos. Se complica con infecciones, trombosis —sobre todo de la vena renal—, aterosclerosis e insuficiencia renal.»',
      repreguntas: [
        { q: '¿Cuáles son los criterios del síndrome nefrótico?', a: 'Proteinuria > 3,5 g/24 h, hipoalbuminemia < 3 g/dl, edema e hiperlipidemia (con o sin lipiduria).' },
        { q: '¿Cuál es la causa más frecuente en niños? ¿Y en adultos?', a: 'Niños: cambios mínimos. Adultos: membranosa. Secundaria (y global): diabetes. > 75 años: amiloidosis.' },
        { q: '¿Por qué el nefrótico tiene trombosis?', a: 'Pierde antitrombina III por orina, hay hemoconcentración y ↑ fibrinógeno: hipercoagulabilidad (vena renal).' },
        { q: '¿Por qué se infecta?', a: 'Pierde IgG y factor B del complemento (neumococo); el líquido acumulado se sobreinfecta (PBE, celulitis).' },
        { q: '¿Qué es el signo de Muehrcke?', a: 'Bandas blanquecinas transversales en las uñas por hipoalbuminemia.' },
      ],
      practica: {
        choice: [
          { q: 'Síndrome nefrótico:', opciones: ['Hematuria, HTA, hiperazoemia', 'Proteinuria > 3,5 g/día, albúmina < 3, edema, hiperlipidemia', 'Poliuria y nicturia', 'Cilindros hemáticos'], ok: 1, por: 'Las 3 H son del nefrítico.' },
          { q: 'Causa más frecuente de nefrótico en el niño:', opciones: ['Membranosa', 'Cambios mínimos', 'Diabetes', 'Postestreptocócica'], ok: 1, por: 'Adulto: membranosa; secundaria: diabetes.' },
          { q: 'Sedimento típico del nefrótico:', opciones: ['Cilindros hemáticos', 'Cuerpos ovales grasos y cilindros grasos', 'Cilindros leucocitarios', 'Cristales de ácido úrico'], ok: 1, por: '«Cruz de Malta» con luz polarizada.' },
          { q: 'La trombosis del nefrótico se explica por pérdida urinaria de:', opciones: ['Fibrinógeno', 'Antitrombina III', 'Plaquetas', 'Factor VIII'], ok: 1, por: 'Más hemoconcentración e hiperfibrinogenemia.' },
        ],
        desarrollo: [
          { q: 'Definí síndrome nefrótico y explicá su fisiopatología.', a: 'Ver pasos 1 y 3: permeabilidad → hipoalbuminemia → Starling → hipovolemia → SRAA → anasarca.' },
          { q: 'Causas primarias y secundarias.', a: 'Membranosa, cambios mínimos, GEFS; diabetes, LES, amiloidosis, neoplasias, fármacos.' },
          { q: 'Complicaciones del nefrótico.', a: 'Infecciones, trombosis (vena renal), aterogénesis, desnutrición, IRA, IRC.' },
          { q: '¿Cómo diferenciás nefrótico de nefrítico?', a: 'Cuadro de la introducción.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 440–442 · Argente-Álvarez, cap. 48-1.',
    },
    {
      tema: 'nefritico',
      grupo: 'Síndromes glomerulares',
      titulo: 'Síndrome nefrítico',
      porque: [
        'Los **inmunocomplejos** (tras una infección por estreptococo, por ejemplo) se depositan en el glomérulo y **activan el complemento** (por eso C3 y C4 bajan): el capilar se inflama, **colapsa** y cae el **filtrado**.',
        'El túbulo está **sano** y sigue reabsorbiendo sal y agua: **oliguria**, expansión del volumen → **edema** e **HTA volumen-dependiente** (con el SRAA **frenado**).',
        'La inflamación deja pasar **glóbulos rojos** deformados al pasar por el glomérulo (**dismórficos**) que se moldean en los túbulos: **cilindros hemáticos**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Conjunto de signos y síntomas por la **inflamación y lesión** de las células endoteliales o epiteliales del glomérulo, con **colapso de la luz capilar**, **descenso del filtrado** y reducción aguda o subaguda de la función renal. Se caracteriza por **oliguria** con deterioro renal variable, **proteinuria < 3,5 g/24 h**, **hematuria glomerular con cilindros hemáticos**, **HTA**, **hiperazoemia** y **edema** (Ortega). Las «**3 H**»: **hematuria, hipertensión, hiperazoemia**.' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Causas (Ortega p. 443)',
          head: ['Grupo', 'Ejemplos'],
          filas: [
            ['**Posinfecciosas**', '**Postestreptocócica** (la más frecuente y característica: *S. pyogenes*, estreptococo β-hemolítico del grupo A) · otras bacterias (*S. aureus*, endocarditis) · virus (**HBV, HCV, HIV**, EBV) · parásitos'],
            ['**Primarias**', '**Nefropatía por IgA** (enfermedad de Berger), membranoproliferativa, mesangioproliferativa, **extracapilar con semilunas** (rápidamente progresiva)'],
            ['**Secundarias**', '**LES**, vasculitis (PAN, granulomatosis con poliangeítis, Churg-Strauss), **Goodpasture**, crioglobulinemia, **púrpura de Schönlein-Henoch**, **síndrome urémico hemolítico**, PTT'],
          ],
        },

        { t: 'sec', n: 3 },
        {
          t: 'procedimiento',
          titulo: 'Fisiopatología (Ortega p. 443)',
          pasos: [
            'Una noxa (infección, autoinmunidad, tóxicos) → anticuerpos contra antígenos propios o atrapados en el glomérulo → **inmunocomplejos**.',
            'Los inmunocomplejos **activan el complemento** → **↓ CH50, C3 y C4** (hipocomplementemia).',
            'Inflamación → **colapso de los capilares glomerulares** → **↓ filtrado glomerular** → **hiperazoemia**.',
            'El túbulo distal está **preservado** → reabsorbe sal y agua → **oliguria** → expansión del LEC → **edema e HTA** (con el **SRAA reducido**).',
            'Paso de **eritrocitos** al espacio urinario → **hematuria** (70 % microscópica, 30 % macroscópica) y **proteinuria leve a moderada**.',
          ],
        },

        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'Glomerulonefritis postestreptocócica (el modelo)',
          head: ['Momento', 'Qué pasa'],
          filas: [
            ['Día 0', '**Faringitis** o **impétigo** por estreptococo β-hemolítico del grupo A'],
            ['**Período de latencia** (1–3 semanas en la bibliografía general; Ortega y Argente no dan el número)', 'Se forman y depositan los inmunocomplejos'],
            ['Clínica', '**Orina oscura** «rojo amarronada» (color «coca cola»), **edema** de **párpados y maléolos**, **HTA**, **oliguria**'],
            ['Si hay mucha hipervolemia', '**Ingurgitación yugular**, congestión pulmonar y, en casos graves, **edema agudo de pulmón**; **encefalopatía hipertensiva**'],
            ['Evolución', 'En general **autolimitada** (sobre todo en niños)'],
          ],
        },
        { t: 'ojo', text: 'Si es secundario a una enfermedad sistémica se suman sus signos: poliserositis, anemia, fiebre, **púrpura**, **hemoptisis** (Goodpasture, vasculitis), artralgias y artritis.' },

        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Qué busco', items: ['**Edema palpebral** (matinal) y maleolar, leve.', '**TA** elevada; fondo de ojo.', '**Signos de sobrecarga**: ingurgitación yugular, crepitantes, R3, hepatomegalia.', 'Faringe, piel (impétigo, púrpura), articulaciones.'] },

        { t: 'sec', n: 6, titulo: 'Complicaciones (Ortega p. 444)' },
        { t: 'clave', titulo: 'Por la caída del filtrado y la expansión del volumen', items: ['**Insuficiencia cardíaca congestiva** y **edema agudo de pulmón**.', '**Insuficiencia renal aguda** (o rápidamente progresiva).', '**Encefalopatía hipertensiva**.', '**Hiperpotasemia**.'] },

        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Sospecha clínica', text: 'Paciente joven o adulto con **disminución brusca de la diuresis**, **orina oscura amarronada**, **edemas moderados e HTA** → síndrome nefrítico agudo (Ortega).' },
        { t: 'valores', titulo: 'Laboratorio (Ortega p. 444)', filas: [['Proteinuria de 24 h', '**< 3,5 g**'], ['**Sedimento nefrítico**', '**Hematuria dismórfica > 20 %**, **acantocitos > 5 %** y **cilindros hemáticos** (**patognomónicos**)'], ['Función renal', 'Urea y creatinina ↑ leve; clearance ↓ (de leve a IRA)'], ['**FENa**', '**< 1 %** (el túbulo está sano)'], ['Hemograma', 'Hb y Hto ↓ por **hemodilución**; VSG acelerada; leucocitosis'], ['**Etiológico**', 'Postestreptocócica: **ASTO ↑** y **↓ CH50, C3, C4** · sistémicas: FAN, anti-DNA, ANCA, anti-MBG, crioglobulinas']] },
        { t: 'paso', titulo: 'Biopsia renal', text: 'Si hay **hipocomplementemia persistente**, **IRA o rápida progresión**, sospecha de **enfermedad sistémica** o signos que **persisten > 4 semanas**, aun con un cuadro típico postestreptocócico. Patrones de inmunofluorescencia: **granular** con hipocomplementemia (70 %: posinfecciosa, LES), **lineal** anti-MBG (1 %: Goodpasture) y **pauciinmune** ANCA + (30 %: vasculitis).' },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Medidas generales (bibliografía general; no figuran en el apunte de la cátedra)', items: ['**Restricción de sal y agua**, **diuréticos de asa** para el edema y la HTA; antihipertensivos.', 'Antibiótico si persiste la infección estreptocócica.', 'Diálisis si hay criterios (AEIOU). Las formas rápidamente progresivas o sistémicas requieren inmunosupresión según la causa.'] },
      ],
      oral: '«El síndrome nefrítico es la inflamación aguda del glomérulo con colapso de los capilares y caída del filtrado. Se manifiesta con las tres H —hematuria, hipertensión e hiperazoemia— más oliguria, edema leve de párpados y maléolos y proteinuria menor de 3,5 gramos. La causa más frecuente es la glomerulonefritis postestreptocócica: una a tres semanas después de una faringitis o un impétigo por estreptococo del grupo A se forman inmunocomplejos que activan el complemento y lesionan el glomérulo. Como el túbulo está sano, retiene sal y agua y aparecen edema e hipertensión volumen-dependiente. La orina es oscura, el sedimento muestra hematuria dismórfica, acantocitos y cilindros hemáticos, que son patognomónicos, la fracción excretada de sodio es menor del 1 %, las antiestreptolisinas están elevadas y el C3, bajo. Suele ser autolimitada, pero puede complicarse con insuficiencia cardíaca, edema agudo de pulmón, insuficiencia renal aguda y encefalopatía hipertensiva.»',
      repreguntas: [
        { q: '¿Cuáles son las «3 H» del nefrítico?', a: 'Hematuria, hipertensión e hiperazoemia.' },
        { q: '¿Qué antecedente buscás?', a: 'Faringitis o impétigo 1–3 semanas antes (estreptococo del grupo A).' },
        { q: '¿Qué hallazgo del sedimento es patognomónico?', a: 'Los cilindros hemáticos (con hematíes dismórficos y acantocitos).' },
        { q: '¿Por qué la FENa es baja si el riñón falla?', a: 'Porque el túbulo está sano y reabsorbe sodio; falla el glomérulo.' },
        { q: '¿Qué complemento está bajo?', a: 'C3 (y CH50, C4), por consumo de los inmunocomplejos.' },
      ],
      practica: {
        choice: [
          { q: 'Glomerulonefritis postestreptocócica:', opciones: ['Inmediata tras la faringitis', '1–3 semanas después; ASTO ↑, C3 ↓', 'C3 alto', 'Sin hematuria'], ok: 1, por: 'Cilindros hemáticos.' },
          { q: 'Las 3 H del nefrítico:', opciones: ['Hematuria, HTA, hiperazoemia', 'Hipoalbuminemia, hiperlipidemia, hinchazón', 'Hematuria, hipotensión, hipokalemia', 'Hemólisis, HTA, hepatomegalia'], ok: 0, por: 'Más oliguria y edema.' },
          { q: 'Hallazgo patognomónico del sedimento nefrítico:', opciones: ['Cuerpos ovales grasos', 'Cilindros hemáticos', 'Cilindros céreos', 'Leucocituria'], ok: 1, por: 'Con hematíes dismórficos > 20 % y acantocitos > 5 %.' },
          { q: 'La HTA del nefrítico es:', opciones: ['Renina-dependiente con SRAA activado', 'Volumen-dependiente con SRAA reducido', 'Por feocromocitoma', 'Inexistente'], ok: 1, por: 'Retención de sal y agua por el túbulo sano.' },
        ],
        desarrollo: [
          { q: 'Definí síndrome nefrítico y explicá su fisiopatología.', a: 'Inmunocomplejos → complemento → colapso capilar → ↓ FG; túbulo sano → oliguria, edema, HTA; hematuria.' },
          { q: 'Contá la glomerulonefritis postestreptocócica.', a: 'Faringitis/impétigo → latencia 1–3 semanas → orina oscura, edema palpebral, HTA, oliguria; ASTO ↑, C3 ↓; autolimitada.' },
          { q: 'Complicaciones del nefrítico.', a: 'ICC, EAP, IRA, encefalopatía hipertensiva, hiperpotasemia.' },
          { q: '¿Cuándo se biopsia?', a: 'Hipocomplementemia persistente, IRA o rápida progresión, sospecha sistémica, > 4 semanas.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 442–444 · Clase de Ortega, síndrome nefrítico · Argente-Álvarez, cap. 48-2.',
    },
    // ═══════════════════════ INSUFICIENCIA RENAL ═══════════════════════
    {
      tema: 'ira',
      grupo: 'Insuficiencia renal',
      titulo: 'Insuficiencia renal aguda',
      porque: [
        'Pensá el riñón como una **canilla**: puede fallar **antes** (no le llega sangre: **prerrenal**), **en el riñón mismo** (se dañan los túbulos: **renal**, sobre todo necrosis tubular) o **después** (la orina no sale: **posrenal**).',
        'En la **prerrenal** el túbulo está **sano** y, como «cree» que falta volumen, **reabsorbe todo el sodio y el agua**: sodio urinario **bajo** y orina **concentrada**. En la **necrosis tubular** el túbulo está roto y **pierde sodio**: sodio urinario **alto** y orina **isostenúrica**.',
        'Si la hipoperfusión de la prerrenal dura lo suficiente, el túbulo se muere: la **prerrenal se convierte en NTA isquémica**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Deterioro **agudo y abrupto** (horas o días) y **potencialmente reversible** de la función renal, expresado por un **aumento de la creatinina > 50 %** (o 0,3 mg/dl) del basal o una **diuresis < 0,5 ml/kg/h por 6 h o más**, con alteraciones hidroelectrolíticas y ácido-base (Ortega p. 429).' },
        { t: 'paso', titulo: 'La insuficiencia renal en general (Ortega)', text: 'Pérdida de la función **excretora** (retención de urea y creatinina) y de las de **regulación**: ácido-base, agua, electrolitos, metabolismo fosfocálcico, presión arterial y **eritropoyetina**. Según la velocidad: **aguda** (horas-días), **rápidamente progresiva** (semanas, < 12) y **crónica** (> 3 meses).' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Causas (Ortega pp. 430–432)',
          head: ['Tipo', 'Frecuencia', 'Causas'],
          filas: [
            ['**Prerrenal** (funcional, por hipoperfusión)', '**La más frecuente (55 %)**', '**Hipovolemia**: hemorragia, vómitos y diarrea, deshidratación, quemaduras, tercer espacio (pancreatitis, peritonitis), **diuréticos** · **↓ resistencia vascular**: **sepsis**, anafilaxia · **↓ volumen sistólico**: shock cardiogénico, **insuficiencia cardíaca**, TEP, taponamiento · **vasoconstricción renal**: **síndrome hepatorrenal**, **AINE**, hipercalcemia; **IECA en la estenosis renal bilateral**'],
            ['**Renal** (intrínseca, parenquimatosa)', '40 %', '**Necrosis tubular aguda** (80 % de las renales): **isquémica** (prerrenal prolongada) o **tóxica**: exógena (**aminoglucósidos** —IRA no oligúrica a los 5–10 días—, **contraste**, vancomicina, anfotericina, cisplatino, litio, AINE) o endógena (**mioglobina** por rabdomiólisis, hemoglobina, ácido úrico por lisis tumoral, cadenas livianas del **mieloma**) · nefritis intersticial · vasculares (HTA maligna, SUH) · glomerulonefritis'],
            ['**Posrenal** (obstructiva)', '**La menos frecuente (5 %)**', 'Obstrucción de **ambos** riñones o de un riñón único: **hipertrofia prostática**, carcinoma de vejiga, vejiga neurogénica, estenosis uretral, **litiasis** bilateral, tumores pelvianos (cuello uterino, próstata), ligadura accidental del uréter'],
          ],
        },

        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Necrosis tubular isquémica (Ortega p. 431)', items: ['La isquemia lesiona el **endotelio** (↑ endotelina, ↓ óxido nítrico → **vasoconstricción intrarrenal**) y las **células tubulares**, que se desprenden.', 'Las células desprendidas **obstruyen la luz tubular** (↑ presión intraluminal → cae la presión de filtración) y el filtrado **retrofiltra** hacia los capilares.', 'Resultado: **edema intersticial** que agrava la isquemia y **caída del filtrado glomerular**.'] },

        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Manifestaciones (Ortega pp. 432–433)', head: ['Alteración', 'Cómo se ve'], filas: [
          ['**Oligoanuria**', '< 500 ml/24 h; hay formas **no oligúricas (30 %)**. La **anuria** hace sospechar **obstrucción** (posrenal)'],
          ['**Retención nitrogenada**', 'Creatinina ↑ 0,5–1,5 mg/dl/día (> 2 en hipercatabólicos); urea > 200 → pleuritis, **pericarditis**, temblor, obnubilación, coma'],
          ['**Síndrome urémico agudo**', 'Náuseas, vómitos, astenia, aliento urémico, diátesis hemorrágica, **asterixis**, somnolencia, convulsiones, coma, hemorragia digestiva'],
          ['**Sobrehidratación**', 'Edema con fóvea, **quemosis**, crepitantes, **HTA**, **R3**, ingurgitación yugular, ortopnea; **hiponatremia**'],
          ['**Acidosis metabólica**', 'Con brecha aniónica ↑: respiración de **Kussmaul**'],
          ['**Hiperpotasemia** (> 5,5)', 'Debilidad; ECG: **T picudas**, pérdida de P, QRS ancho, **arritmias ventriculares**, paro'],
          ['Otros', 'Hipocalcemia (6–8 sin tetania, por la acidosis), hiperfosfatemia, hipermagnesemia, hiperamilasemia, **anemia** (a la semana), coagulopatía'],
        ] },

        { t: 'sec', n: 5 },
        { t: 'cuadro', titulo: 'Examen físico según la causa (Ortega p. 432)', head: ['Hallazgo', 'Pensar en'], filas: [
          ['**Deshidratación**: piel y mucosas secas, **signo del pliegue**, **hipotensión ortostática**', '**Prerrenal**'],
          ['**Sobrehidratación**: edema, crepitantes, HTA, R3, ingurgitación yugular, ascitis', '**Renal** (parenquimatosa)'],
          ['**Globo vesical**, próstata aumentada', '**Posrenal**'],
          ['Rash, artritis, lesiones de piel', 'Vasculitis, LES'],
        ] },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'RIFLE (Ortega)',
          head: ['Grado', 'Creatinina o filtrado'],
          filas: [
            ['**R**iesgo', 'Creatinina × 1,5 o FG ↓ > 25 %'],
            ['**I**njuria (lesión)', 'Creatinina × 2 o FG ↓ > 50 %'],
            ['**F**alla (insuficiencia)', 'Creatinina × 3 o FG ↓ > 75 %'],
            ['**L**oss (pérdida de función)', 'IRA que persiste **> 4 semanas**'],
            ['**E**SRD (nefropatía terminal)', '**> 3 meses**'],
          ],
        },
        { t: 'ojo', text: '**AKIN** la estadifica de 1 a 3 con la creatinina (aumento ≥ 50 % o ≥ 0,3 mg/dl) y la **diuresis por hora** (< 0,5 ml/kg/h por 6 h). RIFLE agrega dos variables de evolución (L y E).' },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Prerrenal vs NTA: índices urinarios (Ortega p. 434)',
          head: ['', 'Prerrenal', 'NTA'],
          filas: [
            ['**Sodio urinario**', '**< 20 mEq/l**', '**> 40 mEq/l**'],
            ['**FENa**', '**< 1 %**', '> 1 % (> 2 %)'],
            ['Urea/creatinina plasmática', '> 20:1', '< 20:1'],
            ['U/P creatinina', '> 40', '< 20'],
            ['**Osmolaridad urinaria**', '**> 500** (densidad > 1,024)', '**< 400** (densidad ~1,010)'],
            ['Sedimento', '**Normal**', 'Cilindros **granulosos** y de células tubulares'],
          ],
        },
        { t: 'paso', titulo: 'Otros estudios', items: ['Urea, creatinina y clearance **seriados**: si mejoran con la **reposición hidrosalina**, era prerrenal.', '**Ionograma** (hiponatremia, hiperpotasemia), **estado ácido-base**, hemograma (esquistocitos y plaquetopenia → microangiopatía), calcio y fósforo.', 'Sedimento: **cilindros hemáticos** → glomerulonefritis; **leucocitarios + eosinofiluria** → nefritis intersticial alérgica; orina oscura **sin hematíes** → mioglobinuria o hemoglobinuria.', '**Ecografía** (descartar obstrucción, tamaño renal). Biopsia si se sospecha glomerulopatía o si la NTA persiste > 4–6 semanas.'] },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Principios (bibliografía general; el apunte de la cátedra no trae tratamiento)', items: ['**Prerrenal**: reponer volumen y corregir la causa; suspender nefrotóxicos (AINE, aminoglucósidos).', '**Posrenal**: **desobstruir** (sonda vesical, nefrostomía).', '**Renal**: balance hídrico, tratar la hiperpotasemia y la acidosis, ajustar fármacos.', '**Diálisis** si hay criterios: **AEIOU** (ver enfermedad renal crónica).'] },
      ],
      oral: '«La insuficiencia renal aguda es el deterioro agudo y potencialmente reversible de la función renal, con aumento de la creatinina más del 50 % o caída de la diuresis por debajo de 0,5 mililitros por kilo por hora durante 6 horas. Se clasifica con RIFLE: riesgo, creatinina por 1,5; injuria, por 2; falla, por 3; pérdida de función, más de 4 semanas; y terminal, más de 3 meses; o con AKIN. Las causas son prerrenales, las más frecuentes, por hipovolemia, sepsis, insuficiencia cardíaca o AINE; renales, sobre todo la necrosis tubular aguda isquémica o tóxica, por aminoglucósidos, contraste o mioglobina; y posrenales, las menos frecuentes, por obstrucción de ambos riñones, como la hipertrofia prostática. Clínicamente hay oliguria —y la anuria sugiere obstrucción—, sobrecarga de volumen, síndrome urémico, acidosis con Kussmaul e hiperpotasemia, que es lo más peligroso. Para diferenciar la prerrenal de la necrosis tubular miro el sodio urinario, menor de 20 en la prerrenal y mayor de 40 en la necrosis, la fracción excretada de sodio y el sedimento.»',
      repreguntas: [
        { q: '¿Por qué el sodio urinario es bajo en la IRA prerrenal?', a: 'El túbulo está sano y reabsorbe todo el sodio para compensar la hipoperfusión.' },
        { q: '¿Qué te hace pensar en una causa posrenal?', a: 'Anuria brusca, globo vesical, hipertrofia prostática.' },
        { q: '¿Qué significa la L de RIFLE?', a: 'Pérdida de función: IRA que persiste más de 4 semanas.' },
        { q: '¿Cuál es la complicación más peligrosa?', a: 'La hiperpotasemia: arritmias ventriculares y paro.' },
        { q: '¿Cuándo da IRA un aminoglucósido?', a: 'NTA tóxica no oligúrica a los 5–10 días de tratamiento.' },
      ],
      practica: {
        choice: [
          { q: 'Causa más frecuente de IRA:', opciones: ['Posrenal', 'Prerrenal', 'Renal intrínseca', 'Vascular'], ok: 1, por: 'Prerrenal ≈ 55 %; posrenal ≈ 5 %.' },
          { q: 'Sodio urinario < 20 mEq/L:', opciones: ['NTA', 'Prerrenal', 'Obstrucción', 'Nefritis'], ok: 1, por: 'NTA > 40.' },
          { q: 'Orina oscura sin hematíes en el sedimento sugiere:', opciones: ['Glomerulonefritis', 'Mioglobinuria o hemoglobinuria', 'Prerrenal', 'Litiasis'], ok: 1, por: 'Rabdomiólisis o hemólisis.' },
          { q: 'Signo del examen que orienta a IRA prerrenal:', opciones: ['Edema y R3', 'Signo del pliegue e hipotensión ortostática', 'Globo vesical', 'Rash'], ok: 1, por: 'Deshidratación.' },
        ],
        desarrollo: [
          { q: 'Definí IRA y clasificala por RIFLE.', a: 'Ver pasos 1 y 6.' },
          { q: 'Causas prerrenales, renales y posrenales.', a: 'Cuadro del paso 2.' },
          { q: '¿Cómo diferenciás prerrenal de NTA?', a: 'Na urinario, FENa, osmolaridad, sedimento, respuesta a la reposición.' },
          { q: 'Manifestaciones de la IRA.', a: 'Oligoanuria, retención nitrogenada, síndrome urémico, sobrecarga, acidosis, hiperpotasemia.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 429–434 · Clases de Ortega, insuficiencia renal · Argente-Álvarez, cap. 48-4.',
    },
    {
      tema: 'erc',
      grupo: 'Insuficiencia renal',
      titulo: 'Enfermedad renal crónica e indicaciones de diálisis',
      porque: [
        'En la ERC se van perdiendo **nefronas**. Las que quedan reciben más flujo y **filtran de más** (hiperfiltración); con el tiempo esa sobrecarga las **esclerosa**: el proceso es **progresivo e irreversible** (Ortega).',
        'Cuando quedan pocas, el riñón deja de **excretar** (urea, potasio, ácido), de **concentrar** (isostenuria → poliuria y nicturia) y de **fabricar** (eritropoyetina → **anemia**; 1,25-OH vitamina D → **hipocalcemia** → hiperparatiroidismo secundario).',
        'Los síntomas aparecen tarde: el deterioro solo se hace evidente con un filtrado de **20–30 ml/min**, y el síndrome urémico con **< 10–15** (Ortega).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Pérdida **progresiva e irreversible** de la función renal que se produce en meses o años: **daño renal o filtrado disminuido durante más de 3 meses** (Ortega p. 436). Se caracteriza por poliuria y nicturia que terminan en oligoanuria, urea y creatinina elevadas, acidosis metabólica, **anemia crónica** y alteraciones del metabolismo **fosfocálcico**.' },

        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas (Ortega p. 436)', head: ['Grupo', 'Ejemplos'], filas: [
          ['**Glomerulopatías secundarias**', '**Nefropatía diabética** (la principal), amiloidosis, LES'],
          ['**Vasculares**', '**Nefroesclerosis hipertensiva**, nefropatía isquémica'],
          ['Glomerulopatías primarias', 'Focal y segmentaria, IgA, membranosa, extracapilar'],
          ['**Hereditarias**', '**Poliquistosis renal**, síndrome de Alport'],
          ['Tubulointersticiales', 'Analgésicos, reflujo, fármacos, metales'],
          ['**Obstructivas**', 'Hipertrofia prostática, **litiasis**, fibrosis o tumor retroperitoneal'],
        ] },
        { t: 'ojo', text: 'El riñón también envejece: desde los 30 años se pierde ~**1 ml/min de filtrado por año** (una persona de 70 puede tener 70 ml/min). La **obesidad, el tabaco y las dietas hipersódicas e hiperproteicas** lo aceleran.' },

        { t: 'sec', n: 3 },
        { t: 'procedimiento', titulo: 'Fisiopatología (Ortega p. 436)', pasos: ['Noxa → lesión crónica cicatrizal → **↓ número de nefronas**.', 'Compensación: el flujo se redistribuye a las nefronas sanas → **hiperfiltración**.', 'La sobrecarga sostenida produce **esclerohialinosis** de los glomérulos restantes → más destrucción (círculo vicioso).', 'Se acumulan desechos nitrogenados (**síndrome urémico**) y se activan mecanismos compensadores, como el **hiperparatiroidismo secundario**.'] },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Las tres alteraciones iniciales (clearance < 30)', items: ['**Poliuria y nicturia** (isostenuria: no concentra).', '**Anemia normocítica normocrómica** por **déficit de eritropoyetina** (anemia de trastornos crónicos; sobrecarga el corazón → hipertrofia del VI).', '**Retención nitrogenada** (urea, creatinina).'] },
        {
          t: 'cuadro',
          titulo: 'Síndrome urémico (clearance < 10–15) — Ortega p. 437',
          head: ['Sistema', 'Síntomas y signos'],
          filas: [
            ['Piel', '**Prurito**, palidez «pajiza», equimosis, **escarcha urémica**, edema'],
            ['Boca', 'Gusto metálico, **aliento urémico** (amoniacal)'],
            ['Cardiovascular', '**HTA**, ICC, cardiomegalia, **pericarditis** (dolor que cambia con la respiración, **frote pericárdico**)'],
            ['Pulmonar', 'Taquipnea, estertores, derrame pleural'],
            ['Digestivo', 'Anorexia, náuseas, vómitos, **hipo**, hemorragia digestiva'],
            ['Neuromuscular', 'Calambres, **piernas inquietas**, polineuropatía'],
            ['Neurológico', 'Irritabilidad, somnolencia, estupor, coma, **asterixis**, mioclonías, convulsiones'],
            ['Endocrino', 'Dislipidemia, amenorrea, impotencia, ↓ libido'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Complicaciones (Ortega pp. 438–439)',
          head: ['Complicación', 'Mecanismo'],
          filas: [
            ['**HTA**', 'Retención de sodio (volumen-dependiente); a su vez daña el riñón (nefroangioesclerosis)'],
            ['**Alteración fosfocálcica**', '↓ excreción de fósforo (**hiperfosfatemia**) + ↓ 1,25-OH-D3 (**hipocalcemia**) → **hiperparatiroidismo secundario** → **osteítis fibrosa quística** (cráneo en «sal y pimienta», resorción subperióstica), fracturas, **calcificaciones metastásicas**'],
            ['**Acidosis metabólica**', '↓ excreción de H⁺ y pérdida de bicarbonato → **Kussmaul**; acelera la descalcificación'],
            ['Agua y electrolitos', '**Isostenuria**, hiponatremia; el **potasio** sube recién en estadios muy avanzados'],
            ['**Diátesis hemorrágica**', 'Disfunción plaquetaria (tiempo de sangría prolongado); hemopericardio'],
            ['Desnutrición', 'Anorexia, acidosis, dietas hipoproteicas prolongadas'],
          ],
        },
        { t: 'ojo', text: 'La **hipocalcemia** de la ERC **no da tetania**: la **acidosis** aumenta el calcio iónico (Ortega).' },

        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Qué busco', items: ['Piel **pálida amarillenta** («pajiza»), excoriaciones de rascado, equimosis, escarcha urémica.', '**HTA**, edema, signos de sobrecarga; **frote pericárdico**.', '**Kussmaul**, aliento urémico, **asterixis**.'] },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Estadios por filtrado (ml/min/1,73 m²) — Ortega p. 436 (KDIGO)',
          head: ['Estadio', 'Filtrado', ''],
          filas: [
            ['**G1**', '**≥ 90**', 'Daño renal con filtrado normal'],
            ['**G2**', '60–89', 'Descenso leve'],
            ['**G3**', '30–59', 'Moderado'],
            ['**G4**', '15–29', 'Severo'],
            ['**G5**', '**< 15** o en diálisis', '**Falla renal** (nefropatía terminal)'],
          ],
          marca: 4,
        },

        { t: 'sec', n: 7 },
        { t: 'valores', titulo: 'Laboratorio (Ortega p. 439)', filas: [['Urea y creatinina', '**Elevadas**'], ['**Clearance de creatinina**', '↓ (medido o por **Cockcroft-Gault**)'], ['Hemograma', '**Anemia** normocítica normocrómica'], ['Calcio · fósforo', '**Hipocalcemia · hiperfosfatemia**'], ['Gases', '**Acidosis metabólica** con anión restante ↑'], ['Potasio', 'Hiperpotasemia (estadios terminales)'], ['Orina', '**Isostenuria**; cilindros **anchos y céreos**']] },
        { t: 'paso', titulo: 'Imágenes', items: ['**Ecografía**: **riñones chicos (< 10 cm)** → crónica (la diferencia con la aguda).', '**Excepciones** con riñones de tamaño normal o grande: **poliquistosis**, **nefropatía diabética**, **amiloidosis**, mieloma, obstrucción, infiltración tumoral.', 'Radiografía de **manos y cráneo** (osteodistrofia): confirma la cronicidad.'] },
        { t: 'paso', titulo: 'Ante una ERC que empeora, buscar lo reversible (Ortega p. 438)', items: ['**Infección urinaria**, **obstrucción**, **depleción de volumen**, hipercalcemia, **nefrotóxicos**, HTA no controlada, insuficiencia cardíaca.'] },

        { t: 'sec', n: 8 },
        { t: 'clave', titulo: 'Indicaciones de diálisis urgente: AEIOU (pizarra de Ortega)', items: ['**A**cidosis grave: pH < 7,1 o bicarbonato < 15.', '**E**lectrolitos: **potasio > 7** (en la bibliografía, > 6,5 o refractario con cambios en el ECG).', '**I**ntoxicaciones dializables: metanol, litio, salicilatos.', '**O**verload: sobrecarga de volumen que no responde a diuréticos.', '**U**remia: urea > 200 o síntomas (encefalopatía, **pericarditis**).', 'Con **un** criterio alcanza. La oliguria sola, sin otro criterio, no es indicación.'] },
        { t: 'paso', titulo: 'Manejo general (bibliografía general)', items: ['Frenar la progresión: **control de la TA** (IECA o ARA II si hay proteinuria), de la **glucemia**, dejar el tabaco, evitar nefrotóxicos.', 'Tratar complicaciones: eritropoyetina y hierro (anemia), quelantes de fósforo y vitamina D, bicarbonato.', 'En G5: **diálisis** (hemodiálisis o peritoneal) o **trasplante**.'] },
      ],
      oral: '«La enfermedad renal crónica es la pérdida progresiva e irreversible de la función renal, con daño o filtrado disminuido por más de 3 meses. Las causas principales son la nefropatía diabética y la nefroesclerosis hipertensiva, además de glomerulopatías, poliquistosis y obstrucción. Al perderse nefronas, las que quedan hiperfiltran y terminan esclerosándose. Se estadifica por el filtrado: G1 mayor o igual a 90, G2 60 a 89, G3 30 a 59, G4 15 a 29 y G5 menor de 15, la falla renal. Las primeras manifestaciones aparecen con un clearance menor de 30: poliuria y nicturia por isostenuria, anemia normocítica por falta de eritropoyetina y retención nitrogenada; con menos de 10 a 15 aparece el síndrome urémico, con prurito, aliento urémico, pericarditis, asterixis y encefalopatía. Se complica con hipertensión, hiperparatiroidismo secundario con hipocalcemia e hiperfosfatemia, acidosis y diátesis hemorrágica. La ecografía muestra riñones chicos, salvo en la diabetes, la poliquistosis o la amiloidosis. Las indicaciones de diálisis son AEIOU: acidosis, electrolitos —hiperpotasemia—, intoxicaciones, sobrecarga y uremia.»',
      repreguntas: [
        { q: '¿Qué filtrado define el estadio G5?', a: 'Menor de 15 ml/min/1,73 m² o paciente en diálisis.' },
        { q: '¿Por qué el paciente con ERC tiene anemia?', a: 'Por déficit de eritropoyetina (normocítica normocrómica).' },
        { q: '¿Cómo diferenciás IRA de ERC en la ecografía?', a: 'En la crónica los riñones son chicos (< 10 cm), salvo diabetes, poliquistosis, amiloidosis, mieloma.' },
        { q: '¿Por qué la hipocalcemia no da tetania?', a: 'Porque la acidosis aumenta el calcio iónico.' },
        { q: '¿Cuáles son las indicaciones de diálisis?', a: 'AEIOU: acidosis, electrolitos (K), intoxicaciones, sobrecarga, uremia.' },
      ],
      practica: {
        choice: [
          { q: 'ERC estadio G4:', opciones: ['FG 30–59', 'FG 15–29', 'FG < 15', 'FG 60–89'], ok: 1, por: 'G5 < 15.' },
          { q: 'Dato que orienta a ERC y no a IRA:', opciones: ['Riñones grandes', 'Riñones chicos, anemia, hipocalcemia', 'Sodio urinario bajo', 'Inicio en horas'], ok: 1, por: 'Más poliuria y nicturia.' },
          { q: 'ERC con riñones de tamaño normal o grande:', opciones: ['Nefroesclerosis', 'Poliquistosis o nefropatía diabética', 'Glomerulonefritis crónica', 'Pielonefritis crónica'], ok: 1, por: 'También amiloidosis y mieloma.' },
          { q: 'Hiperparatiroidismo de la ERC:', opciones: ['Primario', 'Secundario a hipocalcemia e hiperfosfatemia', 'Por hipercalcemia', 'No ocurre'], ok: 1, por: 'Osteítis fibrosa quística.' },
        ],
        desarrollo: [
          { q: 'Definí ERC y estadificala.', a: 'Daño o FG ↓ > 3 meses; G1 a G5.' },
          { q: 'Fisiopatología de la progresión.', a: 'Pérdida de nefronas → hiperfiltración → esclerohialinosis → más pérdida.' },
          { q: 'Síndrome urémico.', a: 'Cuadro por sistemas.' },
          { q: 'Complicaciones de la ERC.', a: 'HTA, fosfocálcicas, acidosis, hidroelectrolíticas, sangrado, desnutrición, neurológicas.' },
          { q: 'Indicaciones de diálisis.', a: 'AEIOU.' },
        ],
      },
      fuentes: 'Apunte de Ortega, pp. 436–439 · Clase de Ortega, insuficiencia renal (pizarra AEIOU, 18:10) · Argente-Álvarez, cap. 48-4.',
    },
  ],
  noOlvidar: [
    { q: 'Nefrótico', a: 'Proteinuria > 3,5 g, albúmina < 3, edema, hiperlipidemia. Niño: cambios mínimos; adulto: membranosa; secundaria: diabetes; > 75: amiloidosis.' },
    { q: 'Orina del nefrótico', a: 'Espumosa; cuerpos ovales grasos, cilindros grasos, «cruz de Malta».' },
    { q: 'Complicaciones del nefrótico', a: 'Infecciones (factor B, IgG), trombosis (antitrombina III: vena renal), aterogénesis, IRA.' },
    { q: 'Nefrítico', a: '3 H: hematuria, HTA, hiperazoemia + oliguria y edema leve. Cilindros hemáticos patognomónicos.' },
    { q: 'Postestreptocócica', a: '1–3 semanas tras faringitis/impétigo; ASTO ↑, C3 ↓; FENa < 1 %; autolimitada.' },
    { q: 'RIFLE', a: '× 1,5 · × 2 · × 3 · > 4 semanas · > 3 meses.' },
    { q: 'IRA: causas', a: 'Prerrenal 55 % · renal 40 % (NTA 80 %) · posrenal 5 %.' },
    { q: 'Prerrenal vs NTA', a: 'Na urinario < 20 vs > 40 · FENa < 1 vs > 1 · osm > 500 vs < 400 · sedimento normal vs granulosos.' },
    { q: 'ERC: estadios', a: 'G1 ≥ 90 · G2 60–89 · G3 30–59 · G4 15–29 · G5 < 15.' },
    { q: 'ERC: claves', a: 'Poliuria-nicturia, anemia, hipocalcemia-hiperfosfatemia, acidosis, riñones chicos.' },
    { q: 'AEIOU', a: 'Acidosis, electrolitos (K > 7), intoxicaciones, overload, uremia.' },
  ],
};

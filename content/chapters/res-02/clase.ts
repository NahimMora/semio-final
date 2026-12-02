import type { SourceRef } from '@/types';
import type { Diapositiva, Mazo, PlanClase } from '@/clase/tipos';

/*
 * res-02 · Diapositivas interactivas: síndromes respiratorios (reemplazan al video generado, 02/12/2026).
 * Cada «paso» (voz) es la explicación de lo que dicen los profesores y revela una parte de la diapositiva.
 * Fuentes: Argente cap. 36–38, apunte de Ortega pp. 95–122, Merlín (PDF 5–11 y clases grabadas de asma y EPOC),
 * apunte de Marcelo, preguntas reales de finales.
 */
const ORT = (p: string): SourceRef => ({ src: 'libro', p });
const ARG = (p: string): SourceRef => ({ src: 'argente-libro', p });
const MER = (note: string): SourceRef => ({ src: 'merlin', note });
const MAR = (note: string): SourceRef => ({ src: 'marcelo', note });

const diapos: Diapositiva[] = [
  // ─────────────── OBSTRUCTIVO ───────────────
  {
    id: 'sr-mapa',
    sec: 'mapa',
    titulo: 'Cuatro familias de síndromes',
    amplio: true,
    bloques: [
      {
        t: 'arbol',
        raiz: {
          t: 'Síndromes respiratorios',
          hijos: [
            { t: '**Obstructivo** (vía aérea)', d: 'Asma · EPOC (bronquitis crónica y enfisema)', tono: 'sky' },
            { t: '**Parenquimatosos**', d: 'Condensación (neumonía) · atelectasia', tono: 'gold', examen: true },
            { t: '**Pleurales**', d: 'Derrame (y líquido pleural) · neumotórax', tono: 'rose', examen: true },
            { t: '**Insuficiencia respiratoria**', d: 'El final común: tipo I y tipo II', tono: 'lilac' },
          ],
        },
      },
      { t: 'clave', en: 1, text: 'Para cada uno, en el oral: **definición → etiología → fisiopatología → clínica → examen físico → clasificación → estudios → tratamiento**.', tono: 'rose' },
    ],
    voz: [
      'Los síndromes respiratorios se ordenan según **dónde está el problema**: en el bronquio (obstructivo), en el alvéolo (condensación y atelectasia), entre las pleuras (derrame y neumotórax), y el final común de todos, la insuficiencia respiratoria.',
      'Cualquiera que te toque, se responde siempre en el mismo orden y **empezando por la definición**. Así lo piden Rocha, De la Vega y Ortega.',
    ],
    refs: [ARG('cap. 36'), ORT('95–122')],
  },
  {
    id: 'sr-asma-fisio',
    sec: 'obstructivo',
    titulo: 'Asma: inflamación eosinofílica e hiperreactividad',
    etapas: ['normal', 'alteracion', 'mecanismo', 'signo'],
    bloques: [
      {
        t: 'cadena',
        pasos: [
          { k: 'normal', text: 'Bronquio normal: luz amplia, epitelio ciliado, poco moco.' },
          { k: 'alteracion', text: 'Atópico + alérgeno → **Th2** (IL-4, IL-13) → **IgE** sobre el **mastocito**; **IL-5** recluta **eosinófilos**.' },
          { k: 'mecanismo', text: 'Reexposición: el mastocito libera **histamina y leucotrienos** → **broncoespasmo + edema + moco** (minutos). Horas después los **eosinófilos** dañan el epitelio (fase tardía) → **hiperreactividad**.' },
          { k: 'signo', text: 'Bronquio estrecho que se cierra más en la **espiración** → aire atrapado: **sibilancias, espiración prolongada, hipersonoridad**.' },
        ],
      },
      { t: 'clave', en: 3, text: 'Es **reversible**: el salbutamol lo abre. Esa es la clave que lo separa de la EPOC.', tono: 'sky' },
    ],
    voz: [
      'Partimos del bronquio normal: luz amplia, epitelio con cilios y poco moco.',
      'En una persona **atópica**, el alérgeno activa linfocitos **Th2**: con IL-4 e IL-13 el linfocito B fabrica **IgE**, que queda pegada a los mastocitos; con IL-5 llegan los **eosinófilos**, la célula característica del asma. Es una hipersensibilidad tipo I.',
      'Cuando vuelve el alérgeno, el mastocito se degranula: **histamina, leucotrienos, prostaglandinas**. En minutos hay broncoespasmo, edema y moco. Horas después, los eosinófilos descaman el epitelio y dejan al bronquio **hiperreactivo**: cualquier estímulo lo cierra.',
      'Un bronquio estrecho se cierra todavía más en la espiración, porque la presión del tórax lo comprime: el aire queda atrapado. De ahí las sibilancias, la espiración prolongada y la hipersonoridad. Y lo más importante: es **reversible**.',
    ],
    refs: [ORT('106'), ARG('36-1'), MER('clase grabada «Asma bronquial»')],
  },
  {
    id: 'sr-asma-clinica',
    sec: 'obstructivo',
    titulo: 'Tríada del asma y examen en la crisis',
    bloques: [
      { t: 'def', term: 'Tríada', text: '**Disnea, tos y sibilancias** — con **opresión torácica**, tétrada. De noche o de madrugada, en episodios.', tono: 'rose' },
      {
        t: 'cuadro',
        en: 1,
        head: ['', 'Hallazgo'],
        filas: [
          ['Inspección', 'Sentado, frases cortadas, **tiraje**, **músculos accesorios**, tórax hiperinsuflado'],
          ['Palpación', 'Expansión y **VV ↓**, roncus palpable'],
          ['Percusión', '**Hipersonoridad**, bases descendidas'],
          ['Auscultación', '**Espiración prolongada**, **sibilancias espiratorias** difusas'],
        ],
      },
      { t: 'clave', en: 2, text: '**Tórax silencioso** en una crisis = casi no entra aire: **riesgo vital**, no mejoría.', tono: 'red' },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«¿Cuál es la tríada del asma? ¿Y si agrego la opresión?» → tétrada.' },
    voz: [
      'Rocha lo pregunta así: la **tríada** es disnea, tos y sibilancias; si agregás la opresión torácica es la **tétrada**. Decí además cuándo: en episodios, de noche o de madrugada, ante desencadenantes.',
      'Al examen en la crisis: el paciente está sentado, habla con frases cortas, usa los músculos accesorios y tiene tiraje. Las vibraciones están disminuidas, percutís hipersonoridad y auscultás espiración prolongada con sibilancias.',
      'Y la trampa: si en plena crisis **dejás de oír sibilancias**, no es que mejoró; es que ya casi no entra aire. El tórax silencioso es un signo de riesgo vital.',
    ],
    refs: [ORT('107'), ARG('36-1'), MER('PDF 5')],
  },
  {
    id: 'sr-asma-gravedad',
    sec: 'obstructivo',
    titulo: 'Clasificación del asma: gravedad, control y crisis',
    bloques: [
      {
        t: 'cuadro',
        compacto: true,
        head: ['', 'Intermitente', 'Pers. leve', 'Pers. moderada', 'Pers. grave'],
        filas: [
          ['Diurnos', '< 1/sem', '> 1/sem, no diarios', 'Diarios', 'Continuos'],
          ['Nocturnos', '≤ 2/mes', '> 2/mes', '> 1/sem', 'Frecuentes'],
          ['VEF1/PEF', '≥ 80 %', '≥ 80 %', '60–80 %', '≤ 60 %'],
          ['Variabilidad', '< 20 %', '20–30 %', '> 30 %', '> 30 %'],
        ],
      },
      { t: 'interactivo', en: 1, id: 'gravedad-asma' },
      { t: 'clave', en: 2, text: 'Crisis grave (Argente): no puede hablar, **FC > 120**, **FR > 30**, **pulso paradójico > 20 mmHg**, **PEF < 100 L/min**, accesorios.', tono: 'rose' },
    ],
    voz: [
      'El asma crónica se clasifica por gravedad, antes de tratar, en cuatro niveles. Se miran los síntomas de día y de noche, el VEF1 o el pico flujo, y cuánto varía el pico flujo.',
      'Probá el clasificador: fijate que **alcanza una sola característica** de un nivel más grave para subir al paciente a ese nivel. Eso lo dice Argente.',
      'Además está la clasificación por control (bien, parcialmente o mal controlada) y la de la **crisis**. Los signos de crisis grave son los de Argente: no puede hablar, frecuencia cardíaca mayor de 120, respiratoria mayor de 30, pulso paradójico mayor de 20 y pico flujo menor de 100 litros por minuto.',
    ],
    refs: [ARG('cuadro 36-1-2'), MAR('crisis asmática'), MER('PDF 7')],
  },
  {
    id: 'sr-espirometria',
    sec: 'obstructivo',
    titulo: 'Espirometría y prueba broncodilatadora',
    bloques: [
      {
        t: 'secuencia',
        flechas: true,
        items: [
          { ico: 'aire', t: 'Espirometría basal', d: 'Sentado, pinza nasal, inspiración máxima y espiración **forzada y completa**; 3 maniobras' },
          { ico: 'lab', t: 'Tiffeneau < 0,70', d: 'VEF1/CVF bajo = **obstrucción**', tono: 'sky' },
          { ico: 'gota', t: 'Salbutamol', d: '2–4 puffs; repetir a los **15–20 min**' },
          { ico: 'pregunta', t: '¿Mejora el VEF1?', d: '**≥ 12 % y ≥ 200 mL** → asma · si no, EPOC', tono: 'rose' },
        ],
      },
      { t: 'interactivo', en: 1, id: 'prueba-bd' },
      { t: 'prof', en: 2, text: 'Merlín: «es pregunta de examen de la Rocha, de la Vega, de Ortega, de todos». Ortega escribe 15 % (criterio viejo); Merlín dice > 12 % o > 250 mL.' },
    ],
    examen: { origen: 'final', docente: 'Rocha · De la Vega · Ortega', texto: 'Espirometría con prueba broncodilatadora: cómo se hace y cómo diferencia asma de EPOC.' },
    voz: [
      'La espirometría es el estudio clave. El paciente sentado, con pinza nasal, inspira al máximo y sopla **fuerte, rápido y hasta el final**; se repite al menos tres veces. El VEF1 es lo que sale en el primer segundo y la CVF todo lo que sale. Si VEF1 sobre CVF, el **índice de Tiffeneau**, da menos de 0,70, hay obstrucción.',
      'La espirometría dice que hay obstrucción, pero no cuál. Por eso se da **salbutamol** y se repite a los 15 a 20 minutos. Movés los controles: si el VEF1 sube **al menos 12 % y 200 mililitros**, la obstrucción es reversible: asma. Si no, es fija: EPOC.',
      'En la clase de Merlín lo remarcan: es pregunta de examen de todos los profesores. Ortega en su apunte pone 15 %, que es el criterio viejo; respondé 12 % y 200 mL.',
    ],
    refs: [ARG('37-3'), MER('clase EPOC parte 2'), MAR('espirometría')],
  },
  {
    id: 'sr-epoc',
    sec: 'obstructivo',
    titulo: 'EPOC: abotagado azul y soplador rosado',
    bloques: [
      { t: 'def', term: 'EPOC', text: 'Obstrucción **crónica, progresiva e irreversible** por bronquitis crónica o enfisema. Causa: **tabaco**; déficit de **α1-antitripsina**.' },
      {
        t: 'comparar',
        en: 1,
        cols: [
          { titulo: 'Bronquitis crónica', tono: 'sky', items: ['Tos y expectoración **3 meses/año, 2 años**', 'Obeso, **cianótico**, edemas', 'Hipoxemia e **hipercapnia precoces**, poliglobulia', 'Rx: tórax sucio, cardiomegalia'] },
          { titulo: 'Enfisema', tono: 'rose', items: ['Destrucción **distal al bronquíolo terminal**', 'Delgado, **labios fruncidos**, tonel', 'PaO2 60–75, CO2 normal', 'Rx: hiperclaridad, **corazón en gota**'] },
        ],
      },
      { t: 'clave', en: 2, text: '**Litten**: los últimos EIC se retraen en la inspiración. **Hoover**: las últimas costillas van hacia adentro (diafragma aplanado).', tono: 'gold' },
    ],
    examen: { origen: 'final', docente: 'Dr. Ortega', texto: '«¿Qué es el signo de Hoover?»' },
    voz: [
      'La EPOC es obstrucción crónica, progresiva e irreversible. El humo activa neutrófilos y macrófagos que liberan proteasas; normalmente la alfa-1-antitripsina las frena, pero el tabaco la inactiva y se destruyen las paredes alveolares.',
      'Tiene dos caras. La **bronquitis crónica** es una definición clínica: tos y expectoración tres meses por año durante dos años. Es el abotagado azul: cianótico, con edemas, hipercapnia y poliglobulia tempranas. El **enfisema** es anatomopatológico: el pulmón pierde elasticidad y el aire queda atrapado. Es el soplador rosado, delgado, que espira con labios fruncidos.',
      'Ortega pregunta los signos de hiperinsuflación. Litten: los últimos espacios intercostales se hunden en la inspiración. Hoover: las últimas costillas se van hacia adentro, porque el diafragma aplanado tira de ellas. Ojo: en el apunte de Marcelo están cambiados; vale Argente.',
    ],
    refs: [ARG('36-1, cuadro 36-1-3'), ORT('103–105'), MER('PDF 6')],
  },
  {
    id: 'sr-gold',
    sec: 'obstructivo',
    titulo: 'EPOC: GOLD y tratamiento',
    bloques: [
      {
        t: 'cuadro',
        head: ['GOLD', 'VEF1 (con VEF1/CVF < 0,70 post-BD)'],
        filas: [
          ['1 · leve', '≥ 80 %'],
          ['2 · moderada', '50–79 %'],
          ['3 · grave', '30–49 %'],
          ['4 · muy grave', '< 30 %'],
        ],
      },
      { t: 'lista', en: 1, items: ['**A**: pocos síntomas, 0–1 exacerbación → un broncodilatador', '**B**: mMRC ≥ 2 o CAT ≥ 10 → **LABA + LAMA**', '**E**: ≥ 2 exacerbaciones o 1 internación → LABA + LAMA'] },
      { t: 'clave', en: 2, text: 'Lo único que cambia la evolución: **dejar de fumar** y **O2 domiciliario ≥ 15 h/día** si hay hipoxemia crónica.', tono: 'mint' },
    ],
    voz: [
      'La gravedad de la obstrucción se gradúa con GOLD según el VEF1, siempre que la relación VEF1/CVF después del broncodilatador sea menor de 0,70.',
      'Para tratar se combinan síntomas y exacerbaciones en los grupos A, B y E. El A recibe un broncodilatador; el B y el E, broncodilatadores de acción larga combinados: un beta-2 y un anticolinérgico.',
      'En la clase de Merlín insisten: los pilares son **dejar de fumar** y, si hay hipoxemia crónica, oxígeno al menos 15 horas por día. Son lo único que prolonga la vida.',
    ],
    refs: [MAR('GOLD y ABE'), MER('clase EPOC parte 2')],
  },

  // ─────────────── PARÉNQUIMA ───────────────
  {
    id: 'sr-condensacion',
    sec: 'parenquima',
    titulo: 'Condensación o atelectasia: ¿el bronquio está abierto?',
    amplio: true,
    bloques: [
      {
        t: 'comparar',
        cols: [
          { titulo: 'Condensación (neumonía)', tono: 'gold', items: ['Alvéolo **lleno**, bronquio **abierto**', 'Volumen **conservado**', 'VV **aumentadas** · matidez', '**Soplo tubario**, crepitantes, broncofonía', 'Rx: **broncograma aéreo**'] },
          { titulo: 'Atelectasia', tono: 'lilac', items: ['Bronquio **tapado**: el aire se reabsorbe', '**Pierde volumen**: retracción', 'VV **abolidas** · matidez', '**Silencio auscultatorio**', 'Mediastino **hacia el lado enfermo**'] },
        ],
      },
      { t: 'clave', en: 1, text: 'Las dos son mates. La pregunta que las separa: **¿pasa el sonido por el bronquio?**', tono: 'rose' },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«Síndromes de condensación: cómo se ven, cómo se diferencian al examen físico, fisiopatología».' },
    voz: [
      'En la condensación el alvéolo se llena de exudado pero el **bronquio sigue abierto**: el pulmón se vuelve un medio homogéneo que conduce mejor el sonido. Por eso las vibraciones **aumentan**, aparece el soplo tubario y en la Rx se ve el broncograma aéreo. En la atelectasia el bronquio está **tapado**: el aire se reabsorbe, el lóbulo colapsa y tira del mediastino hacia su lado; no pasa la voz, así que vibraciones abolidas y silencio.',
      'Rocha pide justamente esto: cómo se ven y cómo se diferencian. Las dos son mates; la diferencia está en el bronquio.',
    ],
    refs: [ARG('36-2'), ORT('109–112'), MER('PDF 8 y 9')],
  },
  {
    id: 'sr-neumonia',
    sec: 'parenquima',
    titulo: 'Neumonía típica y atípica',
    bloques: [
      { t: 'def', term: 'Neumonía', text: 'Inflamación del parénquima **más allá de los bronquíolos terminales** por un microorganismo.' },
      {
        t: 'cuadro',
        en: 1,
        compacto: true,
        head: ['', 'Típica', 'Atípica'],
        filas: [
          ['Germen', '**Neumococo**, H. influenzae', 'Mycoplasma, Chlamydia, Legionella, virus'],
          ['Comienzo', '**Brusco**, fiebre 39–40 °C con escalofríos', 'Insidioso, febrícula, mialgias'],
          ['Tos', 'Esputo **herrumbroso**', '**Seca**'],
          ['Dolor', '**Puntada de costado**', 'Retroesternal'],
          ['Examen', 'Condensación completa', '**Disociación clínico-radiológica**'],
          ['Rx', 'Alveolar, lobar, broncograma', 'Intersticial, bilateral'],
        ],
      },
      { t: 'clave', en: 2, text: '**Crepitantes**: finos, fin de inspiración, no cambian con la tos (alvéolo). **Subcrepitantes**: gruesos, ambos tiempos, cambian con la tos (secreción bronquial).', tono: 'sky' },
    ],
    examen: { origen: 'final', docente: 'Dr. De la Vega', texto: '«Crepitantes y subcrepitantes» · «Neumonía».' },
    voz: [
      'La neumonía es la inflamación del parénquima más allá de los bronquíolos terminales por un germen que llega, sobre todo, por microaspiración.',
      'La típica, del neumococo, empieza de golpe con fiebre alta y escalofríos, esputo herrumbroso y puntada de costado, y tiene el síndrome de condensación completo. La atípica es insidiosa, con tos seca, y el examen es pobre para lo que muestra la placa: disociación clínico-radiológica.',
      'De la Vega pregunta crepitantes y subcrepitantes, y Merlín lo marca como pregunta de examen. El crepitante nace en el alvéolo: fino, al final de la inspiración, como frotar pelo junto al oído, y no cambia con la tos. El subcrepitante, o húmedo, es aire que burbujea en secreciones de los bronquios: más grueso, en ambos tiempos, y sí cambia con la tos.',
    ],
    refs: [ORT('109–110'), ARG('36-2'), MER('clase de examen respiratorio')],
  },
  {
    id: 'sr-curb',
    sec: 'parenquima',
    titulo: 'Gravedad de la neumonía: CURB-65 y Fine',
    bloques: [
      { t: 'interactivo', id: 'curb65' },
      {
        t: 'cuadro',
        en: 1,
        compacto: true,
        head: ['Fine (PSI)', 'Mortalidad', 'Dónde'],
        filas: [
          ['I–II', '< 1 %', 'Ambulatorio'],
          ['III', '~1–3 %', 'Ambulatorio u observación breve'],
          ['IV', '~8–9 %', '**Internación**'],
          ['V', '~27–31 %', '**Internación / UTI**'],
        ],
      },
    ],
    aclara: { text: 'El índice de Fine no figura en el apunte de Ortega, en Argente ni en los PDF de Merlín: los valores son los del trabajo original (Fine, 1997). Para el oral alcanza con saber las 5 clases y que IV–V se internan.', origen: 'Aclaración' },
    voz: [
      'Para decidir dónde tratar una neumonía se usa el **CURB-65**: confusión, urea alta, frecuencia respiratoria de 30 o más, presión baja y 65 años o más. Un punto cada uno. Marcá los criterios: con 0 o 1 va ambulatorio; con 2, internación en sala; con 3 o más, internación, y con 4 o 5 se piensa en terapia.',
      'El **índice de Fine** suma 20 variables (edad, comorbilidades, examen, laboratorio y Rx) y da cinco clases según la mortalidad: de la I a la III se tratan en forma ambulatoria; la IV y la V se internan.',
    ],
    refs: [MER('PDF 8 (CURB-65)')],
  },
  {
    id: 'sr-atelectasia',
    sec: 'parenquima',
    titulo: 'Atelectasia, neumotórax o neumotórax a tensión',
    bloques: [
      {
        t: 'cuadro',
        compacto: true,
        head: ['', 'Atelectasia', 'Neumotórax', 'A tensión'],
        filas: [
          ['Percusión', '**Mate**', 'Hipersonora', 'Hipersonora'],
          ['Hemitórax', 'Retraído', 'Normal o abombado', 'Abombado'],
          ['Tráquea', '**Hacia el lado enfermo**', 'Central', '**Hacia el lado sano**'],
          ['Hemodinamia', 'Estable', 'Estable', '**Shock**, yugulares ingurgitadas'],
        ],
      },
      { t: 'clave', en: 1, text: 'Atelectasia: el aire se reabsorbe en ~18–20 h; mecanismos **obstructivo**, relajación, compresión, cicatrizal, adhesivo.', tono: 'lilac' },
    ],
    examen: { origen: 'final', docente: 'Dr. De la Vega', texto: '«Atelectasia: diferencia con neumotórax y neumotórax a tensión».' },
    voz: [
      'De la Vega pide comparar estas tres. Todas apagan las vibraciones y el murmullo, pero la atelectasia es **mate** y **tira** de la tráquea hacia su lado; el neumotórax es **hipersonoro**; y el neumotórax a tensión además **empuja** la tráquea al lado sano y da shock.',
      'Recordá cómo se forma la atelectasia obstructiva: el bronquio se tapa por un tumor, un tapón de moco o un cuerpo extraño, el gas del alvéolo pasa a la sangre y en unas 18 a 20 horas el lóbulo colapsa.',
    ],
    refs: [ARG('36-2 y 36-3'), MER('PDF 9'), ORT('111–112')],
  },

  // ─────────────── PLEURA ───────────────
  {
    id: 'sr-starling',
    sec: 'pleural',
    titulo: 'Por qué se acumula líquido: Starling en la pleura',
    bloques: [
      {
        t: 'cuadro',
        head: ['cm H2O', 'Pleura parietal', 'Pleura visceral'],
        filas: [
          ['Hidrostática neta', '30 − (−5) = **35**', '11 − (−5) = **16**'],
          ['Oncótica neta', '34 − 8 = **26**', '**26**'],
          ['Resultado', '**Filtra 9**', '**Reabsorbe 10**'],
        ],
      },
      { t: 'lista', en: 1, items: ['↑ **hidrostática** (IC) → trasudado', '↓ **oncótica** (nefrótico, cirrosis) → trasudado', '↑ **permeabilidad** (infección, tumor) → exudado', '**Bloqueo linfático** → exudado'] },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«Fuerzas de Starling: ¿dónde se producen?»' },
    voz: [
      'Normalmente hay unos 25 mL de líquido entre las pleuras. La parietal, irrigada por arterias sistémicas, tiene más presión: el balance da 9 centímetros de agua a favor de la filtración. La visceral, con presiones pulmonares bajas, reabsorbe con 10. Lo que sobra lo drenan los linfáticos.',
      'Si sube la hidrostática o baja la oncótica, se acumula un **trasudado** con la pleura sana. Si la pleura se inflama o se tapan los linfáticos, se acumula un **exudado**. Trasudado: pensá en una enfermedad sistémica; exudado: en una enfermedad de la pleura.',
    ],
    refs: [ARG('fig. 36-3-4'), MER('PDF 10')],
  },
  {
    id: 'sr-derrame',
    sec: 'pleural',
    titulo: 'Derrame pleural al examen',
    bloques: [
      {
        t: 'cuadro',
        head: ['', 'Hallazgo'],
        filas: [
          ['Inspección', 'Decúbito sobre el lado **sano** al inicio y luego sobre el **enfermo**; abombamiento'],
          ['Palpación', '**VV abolidas** (↑ en el borde superior)'],
          ['Percusión', '**Matidez** con curva de **Damoiseau**, **signo del desnivel**, **columna mate**'],
          ['Auscultación', 'MV abolido; en el borde: **soplo pleurítico** y **egofonía**'],
        ],
      },
      { t: 'clave', en: 1, text: 'La columna es normalmente **sonora**: se vuelve **mate** a la altura de un derrame libre.', tono: 'rose' },
    ],
    examen: { origen: 'final', docente: 'Dr. De la Vega', texto: '«Derrame pleural» — y en la clase de Merlín: «la columna mate es pregunta de examen».' },
    voz: [
      'El líquido cae a la zona declive y separa el pulmón de la pared: por eso las vibraciones y el murmullo se apagan y hay matidez, con un límite que sube hacia la axila (Damoiseau) y que se mueve con la posición si el derrame es libre. En el borde superior el pulmón está comprimido: ahí aumentan las vibraciones y se oyen el soplo pleurítico y la egofonía.',
      'Un detalle que en Merlín marcan como pregunta de examen: la columna vertebral siempre suena; si a la altura del derrame se vuelve **mate**, el derrame está libre.',
    ],
    refs: [ORT('117–120'), ARG('36-3'), MER('clase de examen respiratorio')],
  },
  {
    id: 'sr-toracocentesis',
    sec: 'pleural',
    titulo: 'Toracocentesis: dónde, por qué, frascos y cuánto',
    bloques: [
      {
        t: 'secuencia',
        items: [
          { ico: 'mano', t: 'Posición', d: '**Sentado**, inclinado, brazos apoyados (**jockey**)' },
          { ico: 'pregunta', t: 'Dónde', d: '**Línea axilar posterior, 7.º–8.º EIC**, zona declive' },
          { ico: 'nudo', t: 'Por qué el borde superior', d: 'El **paquete vasculonervioso** va por el borde **inferior** de cada costilla', tono: 'rose' },
          { ico: 'lab', t: 'Frascos', d: '**Fisicoquímico · microbiológico · citológico** + sangre' },
          { ico: 'vaso', t: 'Cuánto', d: 'Diagnóstico 50–100 mL · evacuar **≤ 1–1,5 L** (edema ex vacuo)' },
        ],
      },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«Toracocentesis: dónde y por qué ahí, qué se hace con los frascos, cuánto se saca».' },
    voz: [
      'Es casi textual la pregunta de Rocha. Paciente **sentado**, inclinado hacia adelante, con los brazos apoyados: la posición de jockey que menciona Ortega. Se punza en la **línea axilar posterior, séptimo u octavo espacio**, que es la zona más declive del derrame y queda por encima del diafragma.',
      'La aguja entra por el **borde superior de la costilla de abajo**, porque la vena, la arteria y el nervio intercostal corren por el borde inferior de cada costilla.',
      'El líquido va en **tres frascos**, como anota Marcelo: fisicoquímico (proteínas, LDH, glucosa, pH), microbiológico (Gram, cultivos, ADA) y citológico, con sangre al mismo tiempo para calcular los cocientes de Light. Para diagnosticar alcanzan 50 a 100 mL; si se evacua, no más de 1 a 1,5 litros por vez, porque el pulmón se puede edematizar al reexpandirse.',
    ],
    refs: [ARG('37-8'), ORT('121'), MAR('toracocentesis')],
  },
  {
    id: 'sr-light',
    sec: 'pleural',
    titulo: 'Trasudado o exudado: criterios de Light',
    bloques: [
      { t: 'lista', items: ['Proteínas P/S **> 0,5**', 'LDH P/S **> 0,6**', 'LDH pleural **> 2/3 del límite superior** normal'] },
      { t: 'interactivo', en: 1, id: 'light' },
      { t: 'clave', en: 2, text: 'pH < 7 · glucosa < 60 · leucocitos > 25.000 → **empiema** (tubo) · Hto > 50 % → **hemotórax** · TG > 115 → **quilotórax**', tono: 'gold' },
    ],
    voz: [
      'Con un solo criterio de Light, el líquido es **exudado**. Si no cumple ninguno, es trasudado. Sensibilidad 98 %.',
      'Probá con los valores: subí la LDH pleural y mirá cómo cambia el resultado aunque las proteínas sean bajas.',
      'Además se miran el pH, la glucosa y las células. Un pH menor de 7 o pus es empiema, y lleva tubo de drenaje. Un hematocrito de más de la mitad del de la sangre es hemotórax, y los triglicéridos por encima de 115, quilotórax.',
    ],
    refs: [ARG('38-2'), MER('PDF 10'), ORT('122')],
  },
  {
    id: 'sr-neumotorax',
    sec: 'pleural',
    titulo: 'Neumotórax: tríada de Galliard y la válvula',
    bloques: [
      { t: 'def', term: 'Tríada de Galliard', text: '**VV disminuidas** · **hipersonoridad** · **MV disminuido** (+ soplo anfórico si es completo).', tono: 'rose' },
      {
        t: 'cadena',
        en: 1,
        pasos: [
          { k: 'alteracion', text: 'La lesión funciona como **válvula**: entra aire y no sale.' },
          { k: 'mecanismo', text: 'Sube la presión: **desplaza el mediastino** y aplasta las cavas.' },
          { k: 'signo', text: '↓ retorno venoso: **hipotensión, taquicardia, yugulares ingurgitadas, shock**. Aguja **ya**, sin esperar la Rx.' },
        ],
      },
    ],
    examen: { origen: 'final', docente: 'Dr. Ortega · Dr. De la Vega', texto: '«Tríada de Galliard» (Ortega) · «Neumotórax a tensión» (De la Vega).' },
    voz: [
      'Ortega pregunta la tríada de Galliard: vibraciones disminuidas, hipersonoridad y murmullo disminuido. El aire entre el pulmón y la pared no transmite y resuena. El típico es el varón joven, alto, delgado y fumador que rompe una bulla apical.',
      'De la Vega pregunta el neumotórax a tensión: el agujero funciona como una válvula, entra aire en cada inspiración y no sale. La presión empuja el mediastino al otro lado y aplasta las cavas: cae el retorno venoso y el paciente entra en shock. El diagnóstico es **clínico**: se descomprime con una aguja y después se coloca un tubo.',
    ],
    refs: [ARG('36-3'), ORT('115–117'), MER('PDF 11')],
  },
  {
    id: 'sr-comparador',
    sec: 'pleural',
    titulo: 'Ejercicio: ¿qué síndrome es?',
    bloques: [{ t: 'interactivo', id: 'sindromes-tx' }],
    voz: ['Elegí un síndrome para ver sus cuatro hallazgos clave, y después resolvé el caso de abajo: te muestro los hallazgos y vos decís cuál es. Repetilo hasta que no falles.'],
    refs: [ARG('cap. 36')],
  },

  // ─────────────── INSUFICIENCIA RESPIRATORIA ───────────────
  {
    id: 'sr-ir',
    sec: 'ir',
    titulo: 'Insuficiencia respiratoria: oxigenar o ventilar',
    bloques: [
      {
        t: 'comparar',
        cols: [
          { titulo: 'Tipo I · hipoxémica', tono: 'sky', items: ['PaO2 **< 60**, PaCO2 normal o baja', 'Falla la **oxigenación**', 'Neumonía, edema, TEP, distrés'] },
          { titulo: 'Tipo II · hipercápnica (ventilatoria)', tono: 'rose', items: ['PaO2 < 60 **y PaCO2 > 45**', 'Falla la **bomba**', 'EPOC, sedantes, Guillain-Barré, miastenia, cifoescoliosis'] },
        ],
      },
      { t: 'interactivo', en: 1, id: 'hipoxemia' },
    ],
    examen: { origen: 'final', docente: 'Dr. De la Vega', texto: '«Insuficiencia ventilatoria».' },
    voz: [
      'La insuficiencia respiratoria es una PaO2 menor de 60 respirando aire a nivel del mar, con o sin PaCO2 mayor de 45. Si solo falla la oxigenación, el CO2 queda normal o bajo: tipo I. Si falla la bomba ventilatoria (el centro respiratorio, los nervios, los músculos o la pared), sube el CO2: tipo II, la insuficiencia **ventilatoria** que pregunta De la Vega.',
      'La hipoxemia tiene cinco mecanismos. Tocá cada uno: el más frecuente es la alteración ventilación-perfusión, y el único que **no mejora con oxígeno** es el shunt, porque esa sangre nunca pasa por alvéolos ventilados.',
    ],
    refs: [ORT('96–100')],
  },
];

const fisio: Mazo = {
  id: 'fisio',
  secciones: [
    { id: 'mapa', label: 'Mapa' },
    { id: 'obstructivo', label: 'Obstructivo' },
    { id: 'parenquima', label: 'Parénquima' },
    { id: 'pleural', label: 'Pleura' },
    { id: 'ir', label: 'Insuficiencia respiratoria' },
  ],
  diapos,
};

export const clase: PlanClase = {
  mapa: { raices: [{ id: 'sr', label: 'Síndromes respiratorios', tone: 'sky', hijos: [] }] },
  fisio,
  teoria: { id: 'teoria', secciones: [], diapos: [] },
  video: undefined,
  casos: [],
  simulacroDesarrollos: [],
  anclas: {},
};

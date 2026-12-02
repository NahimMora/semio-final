import type { ApunteUnidad } from './tipos';

const ROCHA = 'Dra. Rocha';

/*
 * Historia clínica — apunte para el oral.
 * Base: Merlín (PDF 1 «Historia clínica», PDF 2 «Generalidades»), contrastado con Argente cap. 6 (pp. 47–55) y cap. 7 (pp. 57–59).
 * La división anamnesis próxima / remota / sistémica es la de Merlín; el contenido de cada parte coincide con Argente.
 */
export const apunte: ApunteUnidad = {
  unidad: 'hc',
  temas: [
    {
      tema: 'hc',
      grupo: 'Historia clínica',
      titulo: 'Historia clínica',
      porque: [
        'Es el **razonamiento del médico escrito en orden**: junto datos (anamnesis y examen), me quedo con los positivos, los agrupo en síndromes y llego a un diagnóstico.',
        'Por eso la **anamnesis** pesa tanto: sola orienta el diagnóstico en más de la mitad de los casos; los estudios confirman, no reemplazan.',
        'Cada parte tiene una **función**: el motivo de consulta orienta al aparato, la enfermedad actual cuenta la historia, los antecedentes dan el terreno y las consideraciones diagnósticas piensan.',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Definición y características' },
        {
          t: 'def',
          text: 'Narración **ordenada y detallada** de los acontecimientos **psicofísicos y sociales, pasados y presentes**, de una persona, que surge de la **anamnesis**, el **examen físico** y la **elaboración intelectual del médico**, y permite emitir un **diagnóstico de salud o enfermedad**.',
        },
        {
          t: 'paso',
          titulo: 'Características',
          text: 'Es un documento **médico, científico, legal, económico y humano**. Debe ser objetiva, completa, ordenada, legible y coherente. **Pertenece al paciente**; el médico y la institución son sus guardianes.',
        },
        { t: 'sec', n: 2, titulo: 'Estructura' },
        { t: 'ilustracion', id: 'hc-estructura' },
        {
          t: 'cuadro',
          titulo: 'Estructura, en orden',
          head: ['Parte', 'Qué contiene'],
          filas: [
            ['**1. Anamnesis**', '**Próxima**: datos personales · motivo de consulta · enfermedad actual y sus antecedentes. **Remota**: antecedentes personales (fisiológicos, patológicos, de medio, hábitos) · heredofamiliares. **Sistémica**: interrogatorio por aparatos.'],
            ['**2. Examen físico**', '**General** (signos vitales, impresión general, piel, TCS, ganglios, SOMA) y **segmentario** (cabeza y cuello, tórax, abdomen, genitales, neurológico).'],
            ['**3. Resumen semiológico**', 'Solo los **datos positivos** de la anamnesis y del examen.'],
            ['**4. Consideraciones diagnósticas**', '**Síndromes** → **diferenciales** → **presuntivo**; plan de estudios y de tratamiento.'],
            ['**5. Evolución diaria**', 'Datos mensurables (temperatura, peso, diuresis, pulso, TA, FR), cambios del examen, resultados, tratamiento.'],
            ['**6. Epicrisis**', 'El cierre, **al alta o al fallecimiento**: diagnóstico de alta, pronóstico y plan.'],
          ],
          marca: 0,
        },
        { t: 'sec', n: 3, titulo: 'Anamnesis' },
        {
          t: 'paso',
          titulo: 'Anamnesis',
          text: 'Indagación **por medio de preguntas** sobre la enfermedad y los antecedentes. La hace el médico, en un ambiente tranquilo y con orden. Interrogatorio **directo** (el paciente), **indirecto** (un familiar) o **mixto**; se consigna si es **confiable**.',
        },
        {
          t: 'cuadro',
          titulo: 'Anamnesis próxima',
          head: ['', 'Qué va', 'Ejemplo'],
          filas: [
            ['**Datos personales**', 'Nombre, **edad, sexo**, nacionalidad, estado civil, **ocupación**, **domicilio**. Orientan: edad y sexo (qué enfermedades), domicilio (patología geográfica), ocupación (enfermedades laborales).', 'Varón, 62 años, minero (neumoconiosis), vive en el norte (chagas).'],
            ['**Motivo de consulta**', 'En **pocas palabras**, el **síntoma o signo** principal **y su tiempo de evolución**. Orienta al aparato afectado. **Nunca un diagnóstico.**', '«Dolor retroesternal de 2 horas de evolución.»'],
            ['**Enfermedad actual**', 'Relato **cronológico** desde el primer síntoma: primero **libre**, después **dirigido** (caracterizo cada síntoma: el dolor con ALICIA). Incluye consultas, estudios, diagnósticos y tratamientos previos. Los antecedentes relacionados van **al principio**.', '«Paciente hipertenso, diabético y tabaquista que hace 2 horas presenta dolor opresivo retroesternal…»'],
          ],
        },
        {
          t: 'clave',
          titulo: 'Cómo la hago (clase de Merlín)',
          items: [
            'Ambiente **tranquilo**, sin interrupciones; una buena HC lleva **15–20 minutos**. El médico **conduce** con preguntas para ordenar la cronología: qué apareció primero y qué molesta más.',
            'Con el paciente, **lenguaje común** («¿el dolor empezó hoy o hace mucho?»); en la **redacción**, **vocabulario técnico**.',
            'Los **datos positivos** pesan más que los negativos.',
            'Edad y sexo orientan: una mujer **en edad fértil** con dolor abdominal obliga a descartar **embarazo**; un varón de 18 años, torsión testicular o apendicitis.',
            'En el motivo de consulta pueden ir las **palabras del paciente** («chuchos» → fiebre constatada), nunca la descripción completa.',
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Anamnesis remota',
          head: ['', 'Qué va'],
          filas: [
            ['**Fisiológicos**', 'Nacimiento, crecimiento y desarrollo. En la mujer: menarca, ritmo menstrual, **FUM**, inicio de relaciones sexuales, embarazos, partos, abortos, lactancia.'],
            ['**Patológicos**', 'Enfermedades de la **infancia** (por sus secuelas) · enfermedades **médicas** · **alérgicos** (a fármacos: se **resaltan en la carátula**) · **quirúrgicos y traumáticos** (fecha, institución, cirujano; fracturas, pérdidas de conocimiento).'],
            ['**De medio**', 'Lugar de nacimiento y residencias · vivienda (servicios, agua, animales) · escolaridad · ocupación · núcleo familiar.'],
            ['**Hábitos**', 'Alimentación, apetito, catarsis, diuresis, sueño · **tabaco** (paquetes/año) · alcohol · infusiones · drogas · medicamentos · sexuales · actividad física.'],
            ['**Heredofamiliares**', 'Padres, hermanos, hijos: edad, salud, **edad y causa de muerte**. Diabetes, HTA, coronaria, neoplasias, TBC. Genograma.'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Para qué sirve cada antecedente (ejemplos de Merlín)',
          head: ['Antecedente', 'Ejemplo'],
          filas: [
            ['Enfermedades de la infancia', '**Parotiditis** en la infancia → esterilidad en el adulto'],
            ['Lugar de residencia y vivienda', 'Norte argentino, **casa de adobe** → **Chagas** (pedir serología)'],
            ['Exposición a tóxicos', 'Zona rural con fumigaciones → intoxicación por **organofosforados**'],
            ['Ocupación', 'Minero → enfermedad respiratoria por polvo; personal de salud → infección intrahospitalaria, pinchazo'],
            ['Núcleo familiar', 'Violencia, abandono, conflictos: una crisis de **pánico** puede simular un infarto'],
            ['Servicio militar, actividad física', 'Lesiones de **pies, rodillas y hombros** por sobreesfuerzo'],
            ['Alérgicos', 'Se escriben **resaltados en la carátula** (p. ej., alergia a la amoxicilina)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Hábitos: términos que preguntan (Merlín)',
          head: ['Hábito', 'Términos'],
          filas: [
            ['**Apetito**', '**Hiporexia** (disminuido) · **anorexia** (pérdida del apetito) · polifagia; su pérdida con adelgazamiento obliga a buscar enfermedad orgánica (p. ej., cáncer gástrico o esofágico)'],
            ['**Diuresis**', '≈ 1,5 L/día · **poliuria** · **oliguria** · **anuria** · **polaquiuria** (más micciones) · **nicturia** (de noche) · **disuria** (dolor o ardor al orinar: síntoma clave de la **infección urinaria**) · **hematuria** · **incontinencia**'],
            ['**Sueño**', '≈ 8 h · **hipersomnia** (embarazo del primer trimestre, hipotiroidismo) · **insomnio de conciliación** (le cuesta dormirse: preocupaciones) o **de terminación** (se despierta temprano y no vuelve a dormirse) · somnolencia'],
            ['**Sexuales**', 'Prácticas, métodos de protección, antecedentes de ETS'],
          ],
        },
        { t: 'ojo', text: 'Identidad de género (Merlín): se **respeta** cómo se percibe el paciente y se consigna lo que dice el **documento**, aclarando la situación (p. ej., mujer trans), porque las enfermedades y el tratamiento dependen de los órganos que tiene.' },
        {
          t: 'paso',
          titulo: 'Anamnesis sistémica',
          text: 'Interrogatorio **por aparatos y sistemas** para no omitir síntomas que el paciente no relacionó: respiratorio, cardiovascular, digestivo, nefrourológico, endocrino, hematológico, nervioso, ginecológico.',
        },
        { t: 'sec', n: 4, titulo: 'Examen físico' },
        { t: 'def', text: 'Acto que realiza el médico **valiéndose de sus sentidos e instrumentos** para reconocer la normalidad o las alteraciones físicas producidas por la enfermedad. Cuatro pilares: **inspección, palpación, percusión y auscultación**.' },
        {
          t: 'cuadro',
          titulo: 'Examen físico: los cuatro métodos',
          head: ['Método', 'Qué es', 'Qué aporta'],
          filas: [
            ['**Inspección**', 'Observar. Empieza **cuando el paciente entra** y sigue en todo el examen. Con buena luz y respetando el pudor.', '**Estática** (paciente quieto) y **dinámica** (espontánea: marcha, movimientos; u ordenada: lo que le pido que haga).'],
            ['**Palpación**', 'Con las manos templadas, primero **superficial** y después **profunda**.', 'Sensibilidad (dolor), **temperatura**, **forma, tamaño, consistencia y situación** (su fin principal), movimientos: vibraciones y latidos.'],
            ['**Percusión**', '**Dígito-digital**: el dedo percutor golpea en martillo sobre el **dedo plexímetro** apoyado de plano.', '**Sonoridad** (pulmón) · **matidez** (sólido o líquido) · **timpanismo** (aire en víscera hueca) · submatidez · hipersonoridad.'],
            ['**Auscultación**', 'Con el estetoscopio (mediata) en ambiente silencioso.', '**Campana**: bajas frecuencias (ruidos cardíacos, algunos soplos). **Membrana**: altas frecuencias.'],
          ],
        },
        {
          t: 'paso',
          titulo: 'Detalles que pide Merlín',
          items: [
            '**Inspección general** (estado general, piel, nutrición, marcha, distribución pilosa) y **segmentaria** (cabeza a pies: asimetrías, deformaciones, **latidos patológicos**, lesiones), con la región **descubierta** y pidiendo permiso.',
            '**Palpación** **monomanual o bimanual**, **superficial** («mano de escultor») o **profunda** (puntos dolorosos). Detecta **hiperestesia** cutánea (dolor al roce) e **hiperalgesia** profunda. La temperatura palpada **siempre se confirma con el termómetro**.',
            '**Percusión**: dedo percutor **en garra** sobre el plexímetro, golpes firmes, no bruscos.',
            '**Estetoscopio** (pregunta de examen): **receptor** con **campana** (bajas frecuencias) y **membrana o diafragma** (altas), **tubos** semirrígidos, **arco** y **olivas** herméticas en el conducto auditivo. Entibiar la membrana antes de apoyarla.',
          ],
        },
        {
          t: 'paso',
          titulo: 'Examen físico: orden',
          items: [
            'De **lo general a lo particular** y con **criterio topográfico**: cabeza, cuello, tórax, abdomen, extremidades; comparando simetrías.',
            '**Examen general**: signos vitales, peso, talla e IMC; **inspección general** (nivel y contenido de la conciencia, actitud, decúbito, facies, hábito constitucional, nutrición e hidratación); piel y faneras, TCS, ganglios, SOMA.',
            'En el **abdomen** el orden cambia: se **ausculta antes de palpar** para no modificar los ruidos hidroaéreos.',
          ],
        },
        {
          t: 'clave',
          titulo: 'Valores que te pueden preguntar',
          items: [
            '**Paquetes/año** = cigarrillos por día × años fumando ÷ 20.',
            '**Diuresis** normal ≈ 1,5 L/día · **oliguria** < 500 mL · **poliuria** > 3000 mL · **anuria**: ausencia de orina.',
            '**Catarsis** normal: de 1–2 por día a 2 por semana.',
          ],
        },
        { t: 'sec', n: 5, titulo: 'Elaboración diagnóstica, evolución y epicrisis' },
        {
          t: 'paso',
          titulo: 'Elaboración: lo que piensa el médico',
          items: [
            '**Resumen semiológico**: datos positivos; es una HC abreviada y la base de lo que sigue.',
            '**Consideraciones diagnósticas**: la **parte más importante**. Merlín insiste: van **síndromes** (síndrome febril, de abdomen agudo, de fosa ilíaca derecha, coledociano), no diagnósticos cerrados; «no se casen con un diagnóstico». Agrupo en **síndromes**, planteo **diferenciales** y llego a un **presuntivo** (anatómico, funcional o etiológico) que orienta estudios y tratamiento hasta el definitivo.',
            '**Evolución diaria** y **epicrisis** al alta o al fallecimiento.',
          ],
        },
        {
          t: 'ojo',
          text: 'Errores típicos: poner un **diagnóstico** en el motivo de consulta («neumonía») o «derivado por el Dr. X»; mezclar los **antecedentes de la enfermedad actual** (estudios y tratamientos de este problema) con los **antecedentes personales**; olvidarse del **resumen semiológico** y de la **epicrisis** al recitar la estructura.',
        },
        { t: 'sec', n: 6, titulo: 'Preguntas reales de final' },
        { t: 'final', docente: ROCHA, q: '¿De qué habla el primer capítulo del Argente?', a: 'De la **relación médico-paciente** (Álvarez y Argente): es el **eje central** del desempeño profesional y debería llamarse **relación médico-persona**. Contrapone dos paradigmas: el **sociológico-humanista**, centrado en **cuidar la salud** y la **calidad de vida** (salud como «construcción cultural y estado progresivo de resolución de las **inequidades sociales**»), y el **biomédico-cientificista**, centrado en **atender la enfermedad**, con asimetría y «fetichismo tecnocrático». **Cuidar** es ir hacia las personas; **atender**, esperar que vengan. Cita a **Ramón Carrillo** («frente a las enfermedades de la pobreza… los gérmenes son una pobre causa de enfermedad») y concluye que **la persona del médico es el principal recurso terapéutico** y el menos costoso: «la palabra del médico puede curar como el mejor fármaco».' },
        { t: 'final', docente: ROCHA, q: 'Características de la historia clínica (médico, económico, etc.).', a: 'Según Argente (cap. 6) es un documento: **médico** (describe hallazgos, síndromes, medidas diagnósticas y terapéuticas; de su lectura surge el razonamiento), **científico** (sus observaciones sirven al conocimiento de la enfermedad), **legal** (todo lo consignado es testimonio y justificación de lo actuado), **económico** (las medidas tienen un costo que pagan la institución, la obra social o el paciente) y **humano** (refleja la relación médico-paciente; «comienza con un apretón de manos»). Además: **objetiva, completa, ordenada, legible**; pertenece al paciente.' },
        { t: 'final', docente: ROCHA, q: 'Motivo de consulta, enfermedad actual y antecedentes de la enfermedad actual.', a: '**Motivo de consulta**: el **síntoma o signo principal** con su **tiempo de evolución**, en pocas palabras; orienta al aparato afectado; nunca un diagnóstico (Merlín). **Enfermedad actual**: el relato **cronológico** desde el primer síntoma, primero **libre** y después **dirigido** (cuándo y cómo empezó, cómo evolucionó, a qué lo atribuye, repercusión general). **Antecedentes de la enfermedad actual (AEA)**: lo ya hecho **por este problema**: consultas previas, estudios, diagnósticos y tratamientos recibidos (traer la documentación para no repetir estudios); Argente agrega que los antecedentes personales **claramente relacionados** se consignan al comienzo de este apartado.' },
        { t: 'final', docente: ROCHA, q: 'Dentición, locuela y deambulación: ¿a qué edad aparecen y por qué se preguntan?', a: 'Son parte de los **antecedentes personales fisiológicos**: Argente pide indagar el **nacimiento** (parto, peso), el **crecimiento y la maduración** («tipo de lactancia, **lenguaje, marcha y dentición**»). Se preguntan porque reflejan el **desarrollo neuromadurativo y el crecimiento**: un retraso orienta a enfermedad congénita, neurológica, endocrina (p. ej., hipotiroidismo) o carencial. *Edades habituales (hitos pediátricos; no figuran en las fuentes de la cátedra):* **primeros dientes ~6 meses**, **primeras palabras ~12 meses**, **marcha independiente ~12–15 meses**.' },
        { t: 'final', docente: ROCHA, q: '«INT CCQ» e «INT SaS»: qué son y por qué se preguntan.', a: '*Estas abreviaturas no aparecen en ninguna de las fuentes (Argente, Merlín, Ortega, Marcelo).* Por el contexto de la anamnesis, lo más probable es que correspondan a **internaciones** previas (clínicas y quirúrgicas: fecha, institución, motivo; Argente: «preguntar cuándo se han realizado consultas o si hubo alguna internación y la causa que la motivó») y al **interrogatorio por sistemas** (anamnesis sistémica: síntomas de cada aparato **para no omitir** lo que el paciente no relacionó). **Confirmá el significado con la cátedra.**' },
        { t: 'final', docente: ROCHA, q: 'Epicrisis.', a: 'Es el **momento intelectivo culminante** de la HC (Argente). Se confecciona **al alta o al fallecimiento** y consigna: datos del paciente, **antecedentes patológicos relevantes**, la **signosintomatología que motivó la internación**, los **diagnósticos diferenciales** planteados y los **estudios** que generaron, el **tratamiento** y sus resultados, la **evolución** y el estado al alta, los **problemas pendientes**, el **diagnóstico de alta** (etiológico, anatomopatológico y funcional), el **pronóstico**, la terapéutica posalta y el seguimiento.' },
      ],
      oral: '«La historia clínica es la narración ordenada y detallada de los acontecimientos psicofísicos y sociales, pasados y presentes, de una persona, que surge de la anamnesis, el examen físico y la elaboración intelectual del médico, y permite llegar a un diagnóstico de salud o enfermedad. Es un documento médico, científico, legal, económico y humano, y pertenece al paciente. Tiene seis partes: anamnesis, examen físico, resumen semiológico, consideraciones diagnósticas, evolución y epicrisis. La anamnesis se divide en próxima, que tiene los datos personales, el motivo de consulta —el síntoma principal con su tiempo de evolución, nunca un diagnóstico— y la enfermedad actual, que es el relato cronológico; remota, con los antecedentes personales fisiológicos, patológicos, de medio y hábitos, y los heredofamiliares; y sistémica, el interrogatorio por aparatos. Después hago el examen físico general y segmentario, resumo los datos positivos y en las consideraciones diagnósticas, que son la parte más importante, agrupo en síndromes, planteo diferenciales y llego a un presuntivo.»',
      repreguntas: [
        { q: '¿Qué diferencia hay entre síntoma, signo y síndrome?', a: 'Síntoma: lo que refiere el paciente. Signo: lo que encuentra el médico. Síndrome: conjunto de síntomas y signos con un mecanismo común, que puede tener varias causas.' },
        { q: '¿Motivo de consulta y motivo de internación son lo mismo?', a: 'No siempre. El de internación es una elaboración del médico: consulta por astenia y se interna por una hepatomegalia pétrea hallada al examinarlo.' },
        { q: '¿Qué es la epicrisis y cuándo se hace?', a: 'El cierre de la HC, al alta o al fallecimiento: diagnóstico de alta, tratamiento y resultados, pronóstico y plan.' },
        { q: '¿Por qué preguntás por TBC en los familiares si no es hereditaria?', a: 'Por el contagio en los convivientes: es un antecedente familiar aunque no hereditario.' },
        { q: '¿De quién es la historia clínica?', a: 'Del paciente; el médico y la institución son sus guardianes legales.' },
        { q: '¿Qué diferencia hay entre los sonidos de percusión?', a: 'Sonoridad: fuerte, tono bajo, prolongada (pulmón). Matidez: escasa intensidad, tono alto, breve (sólido o líquido). Timpanismo: musical (aire en víscera hueca).' },
        { q: '¿Qué es la historia clínica orientada al problema?', a: 'La de Weed, usada en consultorio: base de datos, lista de problemas (lo más importante) y notas de evolución con formato SOAP: subjetivo, objetivo, análisis y plan.' },
        { q: '¿Qué tenés en cuenta en la HC del anciano?', a: 'El deterioro de la memoria y de los sentidos (se completa con interrogatorio indirecto), el contexto social (con quién vive, quién lo cuida) y la polifarmacia.' },
      ],
      practica: {
        choice: [
          { q: 'Motivo de consulta correcto:', opciones: ['Neumonía', 'Tos con expectoración de 5 días de evolución', 'Derivado por su médico', 'Control'], ok: 1, por: 'Síntoma principal + tiempo de evolución; nunca un diagnóstico.' },
          { q: 'La HC es un documento económico porque:', opciones: ['La guarda la institución', 'Las medidas tienen un costo que alguien paga', 'Se cobra la consulta', 'Pertenece al médico'], ok: 1, por: 'Institución, obra social o paciente (Argente).' },
          { q: 'La epicrisis se hace:', opciones: ['Al ingreso', 'Todos los días', 'Al alta o al fallecimiento', 'Solo si hay cirugía'], ok: 2, por: 'Momento intelectivo culminante.' },
          { q: 'El primer capítulo del Argente trata:', opciones: ['La historia clínica', 'La relación médico-paciente', 'El dolor', 'La semiotecnia'], ok: 1, por: 'La HC está en el cap. 6.' },
        ],
        desarrollo: [
          { q: 'Definí la historia clínica y sus características.', a: 'Definición de Argente; médico, científico, legal, económico, humano.' },
          { q: 'Estructura de la HC.', a: 'Anamnesis, examen físico, resumen, consideraciones, evolución, epicrisis.' },
          { q: 'Diferenciá enfermedad actual y AEA.', a: 'Relato cronológico vs consultas, estudios y tratamientos previos por el mismo problema.' },
          { q: 'Antecedentes fisiológicos: qué y por qué.', a: 'Nacimiento, lactancia, dentición, lenguaje, marcha; en la mujer, gineco-obstétricos.' },
        ],
      },
      fuentes: 'Instituto Merlín, «Historia clínica» (PDF y las tres clases grabadas) y «Generalidades» · Argente-Álvarez, Semiología Médica, cap. 6 (pp. 47–55) y cap. 7 (pp. 57–59) · Baré-Califano, Semiotecnia, cap. 1.',
    },
  ],
  noOlvidar: [
    { q: 'Definición', a: 'Narración ordenada y detallada de los acontecimientos psicofísicos y sociales, pasados y presentes; anamnesis + examen + elaboración → diagnóstico.' },
    { q: 'Las seis partes', a: 'Anamnesis · examen físico · resumen semiológico · consideraciones diagnósticas · evolución · epicrisis.' },
    { q: 'Las cinco características', a: 'Médico, científico, legal, económico, humano.' },
    { q: 'Anamnesis próxima', a: 'Datos personales · motivo de consulta · enfermedad actual.' },
    { q: 'Anamnesis remota', a: 'Antecedentes personales (fisiológicos, patológicos, de medio, hábitos) y heredofamiliares.' },
    { q: 'Anamnesis sistémica', a: 'Interrogatorio por aparatos y sistemas.' },
    { q: 'Motivo de consulta bien escrito', a: 'Síntoma + tiempo de evolución, sin diagnóstico.' },
    { q: 'La parte más importante', a: 'Las consideraciones diagnósticas.' },
    { q: 'Paquetes/año', a: 'Cigarrillos/día × años ÷ 20.' },
    { q: 'Los cuatro métodos del examen', a: 'Inspección, palpación, percusión (dígito-digital) y auscultación; en abdomen se ausculta antes de palpar.' },
    { q: 'Sonidos de percusión', a: 'Sonoridad, matidez, timpanismo; submatidez e hipersonoridad.' },
  ],
};

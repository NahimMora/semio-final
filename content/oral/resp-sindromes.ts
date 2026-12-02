import type { ApunteUnidad } from './tipos';

/*
 * Síndromes respiratorios — apunte para el FINAL (reescrito el 02/12/2026 con el orden obligatorio de 9 pasos).
 * Fuentes cruzadas:
 *  - Argente-Álvarez: cap. 36-1 (vías aéreas, pp. 573–578), 36-2 (parénquima, pp. 578–582), 36-3 (pleura, pp. 583–590),
 *    37-3 (espirometría, pp. 613–616), 37-8 (punción pleural, p. 631), 38-2 (derrame pleural, pp. 639–642). Manda ante contradicciones.
 *  - Instituto Merlín: PDF 5 (asma), 6 (EPOC), 7 (obstructivos), 8 (neumonía), 9 (atelectasia), 10 (derrame), 11 (neumotórax)
 *    y la clase grabada «Asma bronquial» (parte 1).
 *  - Apunte de Marcelo (fotos 02/12): obstructivo, asma, EPOC, espirometría, pleural, neumotórax, hemotórax; diapositivas «Sx parenquimatoso».
 *  - Apunte de Ortega: pp. 95–122 (gases, insuficiencia respiratoria, vías aéreas, parénquima, pleura).
 *  - Preguntas reales de finales: info-nueva/Preguntas-profes.txt (Dra. Rocha, Dr. De la Vega, Dr. Ortega).
 * Pendiente de cruzar cuando terminen de transcribirse: videos de Merlín de EPOC, neumonía, atelectasia, derrame y neumotórax.
 */

const ROCHA = 'Dra. Rocha';
const VEGA = 'Dr. De la Vega';
const ORTEGA = 'Dr. Ortega';

export const apunte: ApunteUnidad = {
  unidad: 'resp-sindromes',
  intro: {
    titulo: 'Los síndromes respiratorios en un solo cuadro',
    bloques: [
      {
        t: 'cuadro',
        head: ['Síndrome', 'Inspección', 'Palpación (expansión · VV)', 'Percusión', 'Auscultación', 'Mediastino'],
        filas: [
          ['**Obstructivo** (asma, EPOC)', 'Tórax hiperinsuflado (en tonel), tiraje, músculos accesorios', '↓ · **↓**', '**Hipersonoridad**, bases descendidas', 'MV ↓, **espiración prolongada**, **sibilancias** y roncus', 'Central'],
          ['**Condensación** (neumonía)', 'Taquipnea, hipopnea', '↓ del lado enfermo · **↑**', '**Matidez** con columna sonora', '**Soplo tubario**, **crepitantes**, broncofonía, pectoriloquia', 'Central'],
          ['**Atelectasia** (obstructiva)', '**Retracción** del hemitórax', '↓ o abolida · **abolidas**', '**Matidez**', '**Silencio auscultatorio**', '**Hacia el lado enfermo** (tira)'],
          ['**Derrame pleural**', 'Abovedamiento si es grande', '↓ · **abolidas** (↑ en el borde superior)', '**Matidez** de límite cóncavo (Damoiseau), **columna mate**, signo del desnivel', 'MV abolido; **soplo pleurítico**, **egofonía**, pectoriloquia áfona en el borde', '**Hacia el lado sano** si es grande (empuja)'],
          ['**Neumotórax**', 'Abovedamiento, decúbito sobre el lado enfermo', '↓ · **↓ o abolidas**', '**Hipersonoridad** o timpanismo', 'MV ↓ o abolido; **soplo anfórico** si es completo', 'Hacia el lado sano si es **a tensión**'],
        ],
      },
      { t: 'ojo', text: 'Los dos pares que se confunden y cómo separarlos: **condensación vs atelectasia** → la llave es el **bronquio** (abierto: VV ↑ y soplo tubario; tapado: VV abolidas y silencio). **Derrame vs neumotórax** → los separa la **percusión** (mate vs hipersonoro).' },
      { t: 'ojo', text: 'Regla de memoria (Argente): las **vibraciones vocales aumentan solo en la condensación con bronquio permeable**; en todo lo demás (aire o líquido entre el pulmón y la mano, bronquio tapado, hiperinsuflación) **disminuyen o se abolen**.' },
    ],
  },
  temas: [
    // ═══════════════════════ SÍNDROME OBSTRUCTIVO ═══════════════════════
    {
      tema: 'asma',
      grupo: 'Síndrome obstructivo (de la vía aérea)',
      titulo: 'Asma bronquial (síndrome bronquial obstructivo reversible)',
      porque: [
        'Alérgeno + terreno atópico → respuesta **Th2 e IgE** → el mastocito libera mediadores y llegan **eosinófilos**: el bronquio queda **inflamado e hiperreactivo**.',
        'Broncoespasmo + edema + moco **estrechan** el bronquio; en la espiración se cierra más y el aire **queda atrapado**: hipersonoridad, espiración prolongada, sibilancias.',
        'Es **reversible**: el salbutamol abre el bronquio (prueba broncodilatadora positiva). Eso lo separa de la EPOC.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Enfermedad **inflamatoria crónica** de la vía aérea, **de base genética**, caracterizada por infiltración de los bronquios por **eosinófilos, linfocitos T y mastocitos** y por **hiperreactividad bronquial**, que produce episodios de **obstrucción difusa, variable y reversible** (espontáneamente o con tratamiento) del flujo aéreo, con **disnea sibilante, tos y opresión torácica**, sobre todo de **noche o de madrugada**.' },
        { t: 'clave', titulo: 'Los pilares (Merlín)', items: ['**Obstrucción bronquial** por broncoespasmo', '**Edema** e **infiltración** de la mucosa · **hipersecreción** de moco', 'Todo sobre un fondo de **hiperreactividad bronquial**', 'Y lo que más importa decir: es **reversible**'] },

        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Terreno (factores predisponentes)', items: ['**Predisposición genética y atopia** (antecedentes familiares de asma u otras alergias: rinitis, dermatitis).', 'Infecciones virales previas (VRS, influenza).'] },
        {
          t: 'cuadro',
          titulo: 'Desencadenantes (lo que dispara la crisis)',
          head: ['Tipo', 'Ejemplos'],
          filas: [
            ['**Alérgenos**', '**Ácaros** del polvo, pólenes, pelos de animales domésticos, hongos (Aspergillus), alimentos (frutillas, mariscos, huevo, nueces, chocolate)'],
            ['**Infecciones**', 'Virus respiratorios, *Chlamydia pneumoniae*, *Mycoplasma*'],
            ['**Ejercicio** e hiperventilación', 'El aire **frío y seco** enfría la mucosa → activa mastocitos → mediadores'],
            ['**Fármacos**', '**AINE / aspirina** (desvían el ácido araquidónico hacia leucotrienos) y **β-bloqueantes** (los orales precipitan crisis en ~60 % de los asmáticos, según Merlín)'],
            ['Irritantes', 'Humo de tabaco, contaminación, olores fuertes, químicos; **asma profesional** (por alergia o irritación)'],
            ['Otros', '**Reflujo gastroesofágico**, emociones (ansiedad, llanto, risa), clima frío, cambios endocrinos, menstruación, embarazo'],
          ],
        },

        { t: 'sec', n: 3 },
        {
          t: 'procedimiento',
          titulo: 'Fisiopatología paso a paso (hipersensibilidad tipo I)',
          pasos: [
            '**Sensibilización**: en un individuo predispuesto, la célula presentadora muestra el alérgeno al **linfocito T CD4**, que se diferencia en **Th2**.',
            'El Th2 libera **IL-4 e IL-13** → el **linfocito B** produce **IgE** específica, que se fija a **mastocitos** y basófilos. El Th2 libera además **IL-5**, que recluta y activa **eosinófilos**.',
            '**Reexposición → fase precoz (minutos)**: el alérgeno se une a la IgE del mastocito → **degranulación** → **histamina, leucotrienos, prostaglandinas y tromboxanos** → **broncoespasmo** (contracción del músculo liso), vasodilatación y aumento de la permeabilidad → **edema**.',
            '**Fase tardía (horas)**: citoquinas y quimioquinas atraen **eosinófilos** (la célula característica), neutrófilos, monocitos y linfocitos. Los eosinófilos liberan proteínas tóxicas que **dañan y descaman el epitelio** (pérdida de cilios) y más mediadores: la inflamación se perpetúa.',
            '**Inflamación crónica → hiperreactividad**: el epitelio dañado deja expuestas terminaciones nerviosas; hay **broncoconstricción colinérgica refleja** y neuropéptidos (sustancia P, neurocinina A, péptido del gen de la calcitonina) que aumentan permeabilidad y moco. El grado de hiperreactividad se correlaciona con la **magnitud de la inflamación**, la **gravedad** y la **necesidad de fármacos**.',
            '**Remodelado** (si no se trata): hipertrofia del músculo liso, hiperplasia de células caliciformes, fibrosis subepitelial y nuevos vasos → la obstrucción puede volverse **parcialmente irreversible**.',
          ],
          interpreta: [
            'Resultado mecánico: **broncoespasmo + edema + moco + infiltrado** → ↓ calibre → ↑ **resistencia** al flujo → la obstrucción es mayor en la **espiración** (la presión intratorácica comprime el bronquio) → **atrapamiento aéreo** e hiperinsuflación.',
            'Resultado gasométrico: alteración **V/Q** → **hipoxemia**; al principio hiperventila (**PaCO2 baja**); si se fatiga, la PaCO2 «se normaliza» y luego **sube** → **acidosis respiratoria** = crisis grave.',
          ],
        },
        { t: 'ojo', text: 'Merlín define con **IL-1, IL-2, histamina y TNF**; Ortega y Marcelo con **Th2, IL-4/IL-13, IgE e hipersensibilidad tipo I**. No se contradicen: en el oral decí «inflamación mediada por mastocitos, **eosinófilos** y linfocitos Th2, con IgE, histamina y leucotrienos».' },

        { t: 'sec', n: 4 },
        { t: 'clave', titulo: 'Tríada del asma (y tétrada)', items: ['**Disnea** espiratoria, paroxística, de predominio **nocturno o de madrugada**', '**Tos** (seca al inicio, luego productiva; casi siempre el **primer síntoma** de una recaída)', '**Sibilancias** (los «pitos»)', '+ **opresión torácica** = **tétrada**'] },
        { t: 'final', docente: ROCHA, q: '¿Cuál es la tríada del asma?', a: '**Disnea, tos y sibilancias**; si se agrega la **opresión torácica** es la tétrada. Agregá cuándo aparecen: en episodios, de noche o de madrugada y ante desencadenantes.' },
        { t: 'paso', titulo: 'Otros síntomas', items: ['**Expectoración** escasa, mucosa, **«perlada»** (con tapones), a veces abundante y suelta que provoca vómitos al toser.', '**Cianosis** central solo en la crisis grave (hipoxemia).', 'Ansiedad, sensación de muerte en la crisis.'] },
        { t: 'paso', titulo: 'Formas clínicas (Merlín)', text: '**Intermitente**, **persistente** (crónica) y **atípica**.' },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico en la crisis',
          head: ['Paso', 'Hallazgo', 'Por qué'],
          filas: [
            ['Inspección', '**Facies disneica y ansiosa**, posición **sentada o semiortopneica**, **frases cortadas**, taquipnea con predominio torácico, **tiraje** (supraclavicular, supraesternal, intercostal), **músculos accesorios** (ECM, escalenos), tórax **hiperinsuflado**; cianosis si es grave', 'La presión pleural muy negativa en la inspiración «succiona» las zonas blandas; el aire atrapado agranda el tórax'],
            ['Palpación', '**Expansión y elasticidad ↓**, **vibraciones vocales ↓**, **roncus palpable** (frémito bronquial)', 'El tórax ya está inflado: no puede expandirse más'],
            ['Percusión', '**Hipersonoridad**, **excursión de las bases ↓** (bases descendidas)', 'Más aire en el pulmón; el diafragma está bajo y aplanado'],
            ['Auscultación', 'MV normal o ↓, **espiración prolongada**, **sibilancias espiratorias** difusas, polifónicas (a veces **audibles a distancia**), roncus', 'El aire pasa turbulento por bronquios estrechos; más en la espiración'],
          ],
        },
        { t: 'ojo', text: '**Tórax silencioso** (silencio auscultatorio) en una crisis = **casi no entra aire**: no es mejoría, es **crisis de riesgo vital**. La clase de Merlín insiste: en la guardia lo prioritario es ver la **gravedad de la sibilancia** y abrir la vía aérea, no hacer el examen completo.' },
        { t: 'final', docente: VEGA, q: '¿Cómo son las sibilancias? Características.', a: 'Ruido agregado **continuo**, **musical**, de **tono alto** (agudo), generado por el paso del aire por **bronquios estrechados** (pequeño calibre). Predominan en la **espiración** en las obstrucciones **intratorácicas** (asma) y en la inspiración en las **extratorácicas** (laringe, tráquea alta). Pueden ser difusas y **polifónicas** (asma) o localizadas y **monofónicas** (tumor, cuerpo extraño). El roncus es el continuo de **tono bajo** (bronquios grandes, secreciones) y **se modifica con la tos**.' },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación de la GRAVEDAD del asma crónica (antes del tratamiento) — Argente cuadro 36-1-2',
          head: ['', 'Intermitente', 'Persistente leve', 'Persistente moderada', 'Persistente grave'],
          filas: [
            ['Síntomas diurnos', '< 1 vez/semana (≤ 2 días/sem)', '> 1 vez/semana pero < 1 vez/día', '**Diarios**; uso diario de β2 de acción corta', '**Continuos**'],
            ['Exacerbaciones', 'Breves (horas a pocos días)', 'Pueden afectar actividad y sueño', 'Afectan actividad y sueño', '**Frecuentes**; actividad física limitada'],
            ['Síntomas nocturnos', '≤ 2 veces/mes', '> 2 veces/mes', '> 1 vez/semana', 'Frecuentes'],
            ['VEF1 o PEF', '**≥ 80 %** del teórico', '**≥ 80 %**', '**60–80 %**', '**≤ 60 %**'],
            ['Variabilidad del PEF', '**< 20 %**', '**20–30 %**', '**> 30 %**', '**> 30 %**'],
          ],
        },
        { t: 'ojo', text: 'Basta **una** característica de la categoría más grave para ubicar al paciente en ella (Argente). Entre crisis, el intermitente está **asintomático con función pulmonar normal**.' },
        { t: 'final', docente: ROCHA, q: '¿Cómo se clasifica el asma?', a: 'Por **gravedad** (antes de tratar): **intermitente, persistente leve, moderada y grave**, según síntomas diurnos, nocturnos, exacerbaciones, **VEF1/PEF** y **variabilidad del PEF** (cuadro de arriba). Por **control** (ya tratado, GINA): **bien controlada, parcialmente controlada y mal controlada** (síntomas diurnos > 2/semana, limitación de actividades, síntomas nocturnos, necesidad de rescate > 2/semana, función pulmonar < 80 %; con 3 o más → mal controlada). Y la **crisis** se clasifica en **leve, moderada, grave y de riesgo vital**.' },
        {
          t: 'cuadro',
          titulo: 'Clasificación de la CRISIS asmática (Marcelo; signos de gravedad de Argente)',
          head: ['', 'Leve', 'Moderada', 'Grave', 'Riesgo vital (paro inminente)'],
          filas: [
            ['Habla', 'Frases completas', 'Frases cortas', '**Palabras sueltas**', 'No habla; somnoliento, **confuso**'],
            ['FR', 'Aumentada', 'Aumentada', '**> 30/min**', 'Bradipnea, respiración ineficaz'],
            ['FC', '< 100', '100–120', '**> 120**', '**Bradicardia**'],
            ['Músculos accesorios', 'No es frecuente', 'Frecuente', 'Habitual', '**Movimiento paradójico** toracoabdominal'],
            ['Pulso paradójico', 'Ausente (< 10 mmHg)', '10–25 mmHg', '**> 20–25 mmHg**', 'Puede faltar (fatiga)'],
            ['Sibilancias', 'Moderadas, espiratorias', 'Intensas', 'Intensas', '**Silencio auscultatorio**'],
            ['PEF', '> 80 %', '60–80 %', '< 60 % (**< 100 L/min**)', 'No se puede medir'],
            ['SatO2 · PaO2', '> 95 % · normal', '90–95 % · 60–80', '**< 90 %** · **< 60**', 'Cianosis'],
            ['PaCO2', '**< 40** (hiperventila)', '< 45', '**≥ 45**', 'Acidosis respiratoria'],
          ],
        },
        { t: 'clave', titulo: 'Signos de gravedad de la crisis (Argente — para recitar)', items: ['**Disnea de reposo** · **imposibilidad de pronunciar frases**', '**Taquicardia > 120** · **taquipnea > 30**', '**Pulso paradójico > 20 mmHg** (especificidad 92–100 %, sensibilidad baja 19–39 %)', '**Flujo espiratorio máximo < 100 L/min**', '**Uso de músculos accesorios**'] },
        { t: 'ojo', text: 'Merlín (PDF 5) pone como gravedad «pulso paradójico **> 10** mm»; Argente y Ortega dicen **> 20 mmHg**. Respondé **> 20** (Argente). Normal: la TA sistólica cae **< 10 mmHg** en la inspiración.' },

        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Cómo se llega al diagnóstico (Argente)', text: '**Antecedentes** personales y familiares de asma o alergias + **clínica** típica + **demostrar obstrucción al flujo aéreo** + **respuesta significativa a los broncodilatadores** (reversibilidad). El estudio clave (el «gold standard» de la clase de Merlín) es la **espirometría con prueba broncodilatadora**.' },
        {
          t: 'valores',
          titulo: 'Parámetros de la espirometría (Argente cap. 37-3)',
          filas: [
            ['**CVF** (capacidad vital forzada)', 'Máximo volumen que se exhala tras una inspiración máxima.'],
            ['**VEF1** (volumen espiratorio forzado en el 1.er segundo)', 'Volumen exhalado en el **primer segundo** de la espiración forzada. Normal **> 80 %** del teórico.'],
            ['**Índice de Tiffeneau** (VEF1/CVF)', 'Normal **0,70–0,80**: en 1 s se sopla el 70–80 % de la CVF. **< 0,70 = obstrucción** (criterio primario).'],
            ['**FEF 25–75**', 'Flujo entre el 25 y el 75 % de la CVF: **vía aérea pequeña** (se altera primero en fumadores y asmáticos en remisión).'],
            ['**PEF** (flujo pico, *peak flow*)', 'Mayor flujo espiratorio, temprano en la maniobra. Se mide también con un **medidor portátil**: sirve para el **control domiciliario**.'],
          ],
        },
        {
          t: 'procedimiento',
          titulo: 'Espirometría + prueba broncodilatadora: técnica, tiempos e interpretación',
          pasos: [
            'Paciente **sentado**, con **pinza nasal**, boquilla conectada al espirómetro. Sin broncodilatadores de acción corta las horas previas.',
            'Maniobra: **inspiración máxima** seguida **inmediatamente** de una **espiración rápida, forzada y completa** (estimularlo a «soplar todo»), hasta que no salga más aire (≥ 6 s).',
            'Repetir **mínimo 3 veces**: se aceptan si son **aceptables y reproducibles**. Los valores se comparan con los **teóricos** (sanos no fumadores de igual edad, sexo y talla).',
            'Si hay obstrucción → se administra **salbutamol** inhalado (β2 de acción corta; la clase de Merlín indica 2 *puffs*; el estándar internacional usa 400 µg = 4 *puffs* con aerocámara).',
            'Se **repite la espirometría a los 15–20 minutos** (Marcelo anota 20 min; el estándar es 10–15 min tras el salbutamol).',
          ],
          interpreta: [
            '**Prueba POSITIVA**: el **VEF1 mejora ≥ 12 % y ≥ 200 mL** respecto del basal → obstrucción **reversible** → **ASMA**.',
            '**Negativa** (mejora < 12 % o < 200 mL): obstrucción **no reversible** → sugiere **EPOC** (daño estructural).',
            'Patrón obstructivo: **VEF1 ↓**, **Tiffeneau < 0,70**, CVF normal o ↓ (↓ si la obstrucción es grave), FEF 25–75 ↓; curva flujo-volumen de **forma cóncava** en la espiración.',
            'Patrón restrictivo: **CVF ↓** con **Tiffeneau normal o ↑** (no es problema de vía aérea sino de volumen). Se confirma midiendo la capacidad pulmonar total.',
            'Una espirometría **normal entre crisis no descarta asma** (es variable): ahí se usan la variabilidad del PEF o la provocación bronquial.',
          ],
        },
        { t: 'ojo', text: 'Fuentes: Marcelo da **12 % y 200 mL** (criterio actual, GINA/ATS); la clase grabada de Merlín (EPOC, parte 2) dice «**> 12 % o > 250 mL**». El apunte de Ortega dice «mejora un **15 %** o más» (criterio viejo). Si te repreguntan, decí **≥ 12 % y ≥ 200 mL** y que antes se usaba 15 %.' },
        { t: 'final', docente: `${ROCHA} · ${VEGA} · ${ORTEGA} (según la clase de Merlín)`, q: 'Espirometría y prueba broncodilatadora: ¿cómo se hace y cómo se interpreta? ¿Cómo diferenciás asma de EPOC?', a: 'Se hace una espirometría basal (inspiración máxima, espiración forzada y completa, 3 maniobras reproducibles); si muestra **patrón obstructivo** (VEF1 ↓, **Tiffeneau < 70 %**), se da **salbutamol** y se repite a los **15–20 min**. Si el **VEF1 mejora ≥ 12 % y ≥ 200 mL** la obstrucción es **reversible → asma**; si no mejora, la obstrucción es **fija → EPOC**. En la clase de Merlín se aclara que «es pregunta de examen de Rocha, De la Vega, Ortega, de todos».' },
        {
          t: 'procedimiento',
          titulo: 'Flujo espiratorio pico (PEF) — monitoreo',
          pasos: ['Con el medidor portátil: inspiración máxima y soplido **corto y explosivo**; se anota el mejor de 3.', 'Se mide **2 veces por día** (mañana y noche, cada 10–12 h), **antes y después** del broncodilatador.'],
          interpreta: ['**Variabilidad diaria** = (PEF más alto − PEF más bajo) / PEF más alto × 100.', 'Variabilidad **> 20 %** apoya el diagnóstico de asma y marca inestabilidad (ver la tabla de gravedad).', 'Sirve para **monitorizar la respuesta al tratamiento** y detectar empeoramiento.'],
        },
        {
          t: 'cuadro',
          titulo: 'Otros estudios',
          head: ['Estudio', 'Qué muestra', 'Cuándo'],
          filas: [
            ['Hemograma', '**Eosinofilia**', 'Apoya el origen alérgico'],
            ['Esputo', '**Eosinófilos**, **cristales de Charcot-Leyden** (restos de eosinófilos), **espirales de Curschmann** (moldes de moco), **cuerpos de Creola** (epitelio descamado)', 'Típico del asma'],
            ['IgE total y específica', 'IgE total **> 100 UI/mL** (poco específica); específica por RAST o ELISA', 'Estudio alérgico'],
            ['Pruebas cutáneas', '**Prick test** (de elección: específico, seguro); intradermorreacción (sensible, poco específica)', 'Identificar el alérgeno'],
            ['Provocación bronquial', 'Caída del VEF1 con **metacolina** o histamina (inespecífica) o con el alérgeno (específica)', 'Clínica sugestiva con espirometría normal'],
            ['Gases arteriales', 'Hipoxemia; **hipocapnia** al inicio; **PaCO2 normal o alta = gravedad**; acidosis respiratoria', 'Crisis grave'],
            ['Rx de tórax', 'Suele ser **normal** o hiperinsuflada', 'Solo si se sospecha **neumonía, neumotórax, neumomediastino, atelectasia** o **asma cardíaca**'],
          ],
        },
        { t: 'paso', titulo: 'Diagnóstico diferencial', items: ['**EPOC** (fumador, irreversible).', '**Asma cardíaca** (insuficiencia cardíaca izquierda: disnea paroxística nocturna, crepitantes, cardiomegalia).', 'Bronquiolitis (niños), **ERGE** (opresión), cuerpo extraño, obstrucción de vía aérea alta (estridor inspiratorio).'] },
        { t: 'paso', titulo: 'Complicaciones', items: ['**Crisis asmática** grave (estado de mal asmático) y paro respiratorio.', '**Atelectasia** por tapones de moco · **neumotórax** · **neumomediastino** · acidosis respiratoria.'] },

        { t: 'sec', n: 8 },
        {
          t: 'cuadro',
          titulo: 'Grupos de fármacos (Merlín)',
          head: ['De rescate (alivio rápido)', 'De control (a largo plazo)'],
          filas: [
            ['**β2 agonistas de acción corta (SABA)**: salbutamol, terbutalina', '**Corticoides inhalados (GCI)**: budesonida, fluticasona, beclometasona — la base del tratamiento antiinflamatorio'],
            ['**Anticolinérgicos** de acción corta: bromuro de ipratropio', '**Inhaladores combinados** GCI + **LABA** (β2 de acción larga: salmeterol, formoterol)'],
            ['**Corticoides orales o IV** (prednisona, hidrocortisona) en la crisis', '**Antileucotrienos** (montelukast) · **inmunomoduladores** (anti-IgE)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Tratamiento escalonado según la gravedad (Marcelo, coincide con GINA)',
          head: ['Gravedad', 'Tratamiento de mantenimiento'],
          filas: [
            ['Intermitente', '**SABA a demanda** (salbutamol)'],
            ['Persistente leve', '**GCI a dosis bajas**'],
            ['Persistente moderada', '**GCI a dosis bajas + LABA** (formoterol)'],
            ['Persistente grave', '**GCI a dosis medias o altas + LABA** ± **corticoides orales** a dosis bajas'],
          ],
        },
        {
          t: 'procedimiento',
          titulo: 'Tratamiento de la crisis (algoritmo de Marcelo)',
          pasos: [
            '**Leve–moderada** (habla frases, sentado, PEF > 50 %): **salbutamol** inhalado cada 20 min (3 dosis en la 1.ª hora) + **corticoide oral** (prednisona ~1 mg/kg) + **O2** si hace falta.',
            '**Grave** (habla entrecortado, músculos accesorios, PEF ≤ 50 %): **salbutamol + bromuro de ipratropio**, **corticoide sistémico**, **O2**, **sulfato de magnesio IV**.',
            '**Riesgo vital** (somnoliento, confuso, tórax silente): **UTI**, broncodilatadores + corticoides sistémicos, **intubación y ventilación mecánica** (Argente: O2 inmediato, preparar intubación, ambú).',
            'Se reevalúa a la hora: si **responde** → alta con plan escrito; si **no responde o empeora** → escalar.',
          ],
        },
        { t: 'ojo', text: 'En una de las fotos de Marcelo hay un cuadro «TTO asma crónico» con **LAMA** y **sulfato de Mg** como mantenimiento: es un **error de copia** (el sulfato de magnesio es de la crisis grave y los LAMA son de la EPOC). Usá el cuadro escalonado de arriba.' },
        { t: 'paso', titulo: 'Medidas generales y objetivos (Merlín)', items: ['**Evitar desencadenantes**; técnica inhalatoria correcta; plan escrito; no indicar β-bloqueantes.', 'Objetivos: controlar síntomas, **prevenir exacerbaciones**, función pulmonar lo más normal posible, evitar efectos adversos, **prevenir el remodelado** (obstrucción irreversible) y la mortalidad.'] },
      ],
      oral: '«El asma bronquial es una enfermedad inflamatoria crónica de la vía aérea, de base genética, caracterizada por infiltración de los bronquios por eosinófilos, linfocitos T y mastocitos y por hiperreactividad bronquial, que produce episodios de obstrucción difusa y reversible al flujo aéreo. Se desencadena por alérgenos como los ácaros, infecciones virales, el ejercicio con aire frío, fármacos como la aspirina y los betabloqueantes, y el reflujo. En un atópico el alérgeno activa una respuesta Th2 con producción de IgE; en la reexposición el mastocito libera histamina y leucotrienos, que dan broncoespasmo y edema, y luego llegan los eosinófilos, que perpetúan la inflamación y dañan el epitelio. Su tríada es disnea, tos y sibilancias, con opresión torácica, sobre todo de noche. Al examen hay tórax hiperinsuflado, tiraje, vibraciones disminuidas, hipersonoridad, espiración prolongada y sibilancias espiratorias. Se diagnostica con espirometría: patrón obstructivo con Tiffeneau menor de 70 % y prueba broncodilatadora positiva, con mejoría del VEF1 de al menos 12 % y 200 mililitros…»',
      practica: {
        choice: [
          { q: 'Prueba broncodilatadora positiva en el adulto:', opciones: ['VEF1 mejora ≥ 5 %', 'VEF1 mejora ≥ 12 % y ≥ 200 mL', 'CVF cae ≥ 20 %', 'Tiffeneau sube a 0,60'], ok: 1, por: 'Se mide el VEF1 15–20 min después del salbutamol: ≥ 12 % y ≥ 200 mL = reversible (asma). Ortega trae el criterio viejo de 15 %.' },
          { q: 'Un paciente en crisis asmática tiene silencio auscultatorio. Esto indica:', opciones: ['Que la crisis cedió', 'Que tiene un derrame', 'Crisis de riesgo vital: casi no entra aire', 'Que debe hacerse una espirometría'], ok: 2, por: 'Sin flujo no hay sibilancias: el tórax silencioso es signo de gravedad extrema, no de mejoría.' },
          { q: 'Célula inflamatoria característica del asma:', opciones: ['Neutrófilo', 'Eosinófilo', 'Linfocito CD8', 'Macrófago alveolar'], ok: 1, por: 'El asma es inflamación eosinofílica (Th2, IL-5); en la EPOC predominan neutrófilos, macrófagos y CD8.' },
          { q: 'Según Argente, es signo de gravedad de la crisis:', opciones: ['FC 95/min', 'Pulso paradójico > 20 mmHg', 'Sibilancias espiratorias', 'Tos seca'], ok: 1, por: 'Gravedad: disnea de reposo, no puede hablar, FC > 120, FR > 30, pulso paradójico > 20, PEF < 100 L/min, músculos accesorios.' },
          { q: 'Asma persistente moderada:', opciones: ['Síntomas < 1/semana, VEF1 ≥ 80 %', 'Síntomas diarios, nocturnos > 1/semana, VEF1 60–80 %', 'Síntomas continuos, VEF1 ≤ 60 %', 'Síntomas > 1/semana pero no diarios, variabilidad < 20 %'], ok: 1, por: 'Moderada = diarios, uso diario de SABA, nocturnos > 1/semana, VEF1 60–80 %, variabilidad > 30 %.' },
          { q: 'Hallazgo del esputo asmático:', opciones: ['Esputo herrumbroso', 'Cristales de Charcot-Leyden y espirales de Curschmann', 'Broncorrea de 500 mL', 'Vómica'], ok: 1, por: 'Charcot-Leyden (restos de eosinófilos), Curschmann (moldes de moco) y cuerpos de Creola.' },
        ],
        desarrollo: [
          { q: 'Explicá la fisiopatología del asma desde la sensibilización hasta la crisis.', a: 'Atopia → Th2 (IL-4, IL-13) → IgE sobre mastocitos; IL-5 → eosinófilos. Reexposición: degranulación → histamina, leucotrienos, prostaglandinas → broncoespasmo, edema (fase precoz). Fase tardía: eosinófilos, daño epitelial, hiperreactividad. Resultado: ↓ calibre, atrapamiento aéreo, alteración V/Q, hipoxemia.' },
          { q: '¿Cómo diferenciás asma de EPOC?', a: 'Asma: joven, atópico, episódico, nocturno, inflamación eosinofílica, obstrucción **reversible** (prueba BD positiva), PEF muy variable. EPOC: > 40 años, fumador, síntomas progresivos, inflamación neutrofílica, obstrucción **irreversible** (VEF1/CVF < 0,70 post-BD).' },
          { q: 'Describí el examen físico del asmático en crisis y explicá cada hallazgo.', a: 'Ver cuadro: tiraje y accesorios (presión pleural muy negativa), hiperinsuflación (atrapamiento), VV ↓, hipersonoridad, espiración prolongada y sibilancias (flujo turbulento por bronquios estrechos, peor en espiración).' },
          { q: 'Clasificá la crisis asmática y nombrá los signos de riesgo vital.', a: 'Leve, moderada, grave, riesgo vital. Riesgo vital: confusión o somnolencia, bradicardia, movimiento paradójico, silencio auscultatorio, cianosis, PaCO2 alta.' },
          { q: '¿Qué es el PEF y para qué sirve?', a: 'Flujo espiratorio máximo; se mide con medidor portátil 2 veces/día; variabilidad = (máx − mín)/máx × 100; > 20 % apoya asma; sirve para monitorear el tratamiento.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-1 (pp. 573–576; cuadro 36-1-2) y cap. 37-3 (espirometría, pp. 613–615) · Instituto Merlín PDF 5 «Asma» y PDF 7, clase grabada «Asma bronquial» (parte 1) · Apunte de Marcelo (obstructivo, asma, crisis, espirometría) · Apunte de Ortega pp. 101–108.',
    },
    {
      tema: 'bronquitis-epoc',
      grupo: 'Síndrome obstructivo (de la vía aérea)',
      titulo: 'EPOC: bronquitis crónica y enfisema',
      porque: [
        'El humo activa **macrófagos y neutrófilos** que liberan **proteasas** (elastasa, metaloproteinasas). Normalmente la **α1-antitripsina** las frena; el tabaco la inactiva → se destruyen las paredes alveolares (**enfisema**).',
        'En el bronquio, la irritación crónica da **hiperplasia de glándulas** y **más moco** (bronquitis crónica). En los vasos, la **hipoxia** contrae las arteriolas → hipertensión pulmonar → **cor pulmonale**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**EPOC**: obstrucción **crónica** al flujo aéreo, **progresiva e irreversible**, debida a **bronquitis crónica** o **enfisema pulmonar** (Argente).' },
        { t: 'valores', filas: [['**Bronquitis crónica** (definición **clínica**)', '**Tos y expectoración** al menos **3 meses de cada año** durante **2 años consecutivos**, sin otra causa que la explique.'], ['**Enfisema** (definición **anatomopatológica**)', 'Agrandamiento **anormal y permanente** de los espacios aéreos **distales al bronquíolo terminal**, con **destrucción de sus paredes** y **sin fibrosis**.']] },
        { t: 'ojo', text: 'No todo bronquítico crónico ni todo enfisema en la TC es EPOC: hace falta **obstrucción demostrada** por espirometría. El asma con obstrucción parcialmente irreversible hoy **se excluye** de la EPOC (otro mecanismo).' },

        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Etiología y factores de riesgo', items: ['**Tabaco**: el factor más importante (no todos los fumadores la desarrollan → hay factores adicionales).', '**Déficit de α1-antitripsina** (genético, < 1–2 % de los casos): EPOC temprana, enfisema **panacinar**.', '**Exposición laboral**: polvos minerales (minas, fundiciones) y vegetales (granos, algodón).', '**Contaminación** ambiental (exacerbaciones; sinergia con el tabaco); humo de biomasa.', '**Hiperreactividad bronquial y atopia**; infecciones respiratorias repetidas; edad; sexo masculino.'] },
        { t: 'paso', titulo: 'Epidemiología', text: 'Entre las primeras cinco causas de enfermedad en mayores de 60 años; más frecuente en hombres; tercera causa de muerte en el mundo (Merlín, Ortega).' },

        { t: 'sec', n: 3 },
        {
          t: 'cuadro',
          titulo: 'Fisiopatología en tres territorios (Ortega + Merlín)',
          head: ['Territorio', 'Qué pasa', 'Consecuencia'],
          filas: [
            ['**Bronquial**', 'Agresión constante → inflamación (macrófagos → IL-8 y LTB4 → **neutrófilos**; **linfocitos CD8**) → **hiperplasia de glándulas mucosas y células caliciformes**, metaplasia escamosa, cilios dañados, hipertrofia de músculo liso; estímulo parasimpático (broncoconstricción). **TGF-β y EGF** → fibroblastos y mucina', '**Más moco**, pared engrosada → **bronquitis crónica**; obstrucción progresiva'],
            ['**Parénquima**', 'Desequilibrio **proteasas / antiproteasas**: el tabaco **inactiva la α1-antitripsina** y activa macrófagos y neutrófilos que liberan **elastasas y metaloproteinasas (MMP-1, MMP-9)** → destrucción de las paredes alveolares', '**Enfisema**: se pierde la **retracción elástica**; la espiración (pasiva) no vacía el pulmón → **atrapamiento aéreo** e hiperinsuflación (↑ volumen residual)'],
            ['**Vascular**', '**Vasoconstricción hipóxica** de las arteriolas pulmonares + destrucción del lecho capilar', '**Hipertensión pulmonar** → sobrecarga del VD → **cor pulmonale crónico**'],
          ],
        },
        { t: 'paso', titulo: 'Tipos de enfisema', items: ['**Centroacinar** (centrolobulillar): bronquíolo respiratorio; **el más frecuente**, ligado al **tabaco**, en vértices.', '**Panacinar** (panlobulillar): todo el acino; ligado al **déficit de α1-antitripsina**, en bases.', '**Paraseptal**: porción distal, junto a tabiques y pleura (bullas → neumotórax).'] },
        { t: 'paso', titulo: 'Consecuencia funcional', text: 'Disminución del **flujo espiratorio forzado** (↓ VEF1/CVF), **atrapamiento aéreo** (la hiperinsuflación compensa al principio pero aplana el diafragma) y alteración del **intercambio gaseoso** (V/Q).' },

        { t: 'sec', n: 4 },
        { t: 'clave', titulo: 'Los tres síntomas cardinales (Merlín)', items: ['**Tos crónica** (intermitente o diaria, predominio **matutino**)', '**Expectoración**', '**Disnea progresiva y persistente**, que empeora con el ejercicio'] },
        { t: 'paso', titulo: 'Disnea en la EPOC (Ortega)', text: 'El paciente «se ahoga», «se le cierra el pecho»; respira mejor **sentado**, pero no es una ortopnea típica. Cianosis en la obstrucción severa. **Exacerbación** (Argente): ↑ disnea, tos con **cambio del esputo** (volumen, viscosidad, color) y ↑ obstrucción; causa habitual: infección (más viral que bacteriana).' },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Bronquitis crónica vs enfisema (Argente cuadro 36-1-3 + Ortega + Marcelo)',
          head: ['', 'Bronquitis crónica — «abotagado azul» (blue bloater)', 'Enfisema — «soplador rosado» (pink puffer)'],
          filas: [
            ['Síntoma predominante', '**Tos y expectoración** abundante, matinal, mucopurulenta', '**Disnea** de esfuerzo (temprana)'],
            ['Disnea', 'Tardía e intermitente', 'Precoz, intensa'],
            ['Hábito', 'Normal u **obeso**, pícnico; **cianótico**; **edemas** (IC derecha)', '**Delgado**, longilíneo, pérdida de peso; rosado; espira con **labios fruncidos**'],
            ['Inspección', 'Tórax normal o hiperinflado; no usa accesorios en reposo', '**Tórax en tonel**, polipnea, **músculos accesorios**, tiraje bajo; **signos de Litten y Hoover**; acropaquia'],
            ['Palpación', 'Expansión y VV normales o ↓', 'Elasticidad ↓, **VV ↓ o abolidas**'],
            ['Percusión', 'Normal o hipersonora', '**Hipersonoridad**, descenso de las bases, desaparece la matidez cardíaca'],
            ['Auscultación', 'MV normal o ↓; **roncus, sibilancias y subcrepitantes** que cambian con la tos', '**MV muy ↓**; espiración prolongada; pocos o ningún ruido agregado'],
            ['Gases', '**Hipoxemia e hipercapnia precoces** (PaO2 45–60, PaCO2 ↑)', 'PaO2 60–75 (hipoxemia tardía), PaCO2 normal'],
            ['Hematocrito', '**Poliglobulia** precoz', 'Ausente o tardía'],
            ['Rx de tórax', '«Tórax sucio»: ↑ **trama broncovascular**, paredes bronquiales engrosadas, **cardiomegalia**, signos de HTP', '**Hiperclaridad**, ↓ trama vascular, diafragmas **aplanados**, costillas **horizontales**, ↑ espacios intercostales, **corazón en gota**'],
            ['Cor pulmonale · IR', '**Temprano** · episodios recidivantes que mejoran con O2', '**Tardío** · terminal, poca respuesta'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Signos de hiperinsuflación (Argente) — pregunta del Dr. Ortega',
          head: ['Signo', 'Qué se ve', 'Por qué'],
          filas: [
            ['**Signo de Litten**', 'Los **últimos espacios intercostales se retraen** en la inspiración', 'El diafragma descendido pierde la «zona de aposición»: esos espacios reflejan la presión **torácica** (negativa) y no la abdominal'],
            ['**Signo de Hoover**', 'Las **últimas costillas se desplazan hacia adentro** en la inspiración', 'El diafragma **horizontalizado**, al contraerse, tira de las costillas hacia el centro'],
            ['Espiración prolongada', 'Con el estetoscopio en el cuello: espiración forzada **> 3–4 s** (puede llegar a 8–15 s)', 'Obstrucción al flujo, cualquiera sea el nivel'],
            ['Diafragma bajo', 'Límite inferior en la **11.ª–12.ª costilla** (normal 9.ª–10.ª); **excursión 2–3 cm** (normal 4–6)', 'Pulmón hiperinsuflado'],
          ],
        },
        { t: 'final', docente: ORTEGA, q: '¿Qué es el signo de Hoover?', a: 'Es el **desplazamiento hacia adentro de las últimas costillas durante la inspiración**, porque el diafragma **aplanado** por la hiperinsuflación, al contraerse, tracciona las costillas hacia la línea media. Junto con el **signo de Litten** (retracción inspiratoria de los últimos espacios intercostales) indica **hiperinsuflación importante**, habitual en el **enfisema grave**. (Ojo: el apunte de Marcelo tiene las definiciones de Hoover y Litten cambiadas; vale Argente.)' },

        { t: 'paso', titulo: 'Lo que suma la clase de Merlín (EPOC 1–3)', items: ['Examen de **todo** EPOC, antes de hablar de enfisema o bronquitis: **signos de tabaquismo activo** (dedos y dientes amarillos, olor a tabaco), **espiración prolongada**, sibilancias, cianosis, respiración rápida y superficial, músculos accesorios, taquipnea.', 'Merlín los llama **tipo A** (enfisematoso, «soplador rosado»: delgado o caquéctico, ansioso, tórax en tonel, labios fruncidos, rosado por vasodilatación) y **tipo B** (bronquítico, «abotagado azul»: obeso por el sedentarismo que impone la disnea, facies abotagada, cianosis central, edemas por IC derecha).', 'Tos del EPOC: **matinal**, «de perro», con la expectoración acumulada en la noche.'] },
        { t: 'ojo', text: 'Corregí estas afirmaciones de las clases de EPOC de Merlín con Argente: el enfisema y la bronquitis crónica **no son complicaciones** que aparecen después de la EPOC: son las **dos formas** que la componen. La **α1-antitripsina** es una **antiproteasa** que frena la elastasa de los neutrófilos, no la que «da elasticidad» ni fabrica surfactante. El enfisema del tabaco (**centroacinar**) predomina en los **vértices**; el **panacinar** (déficit de α1-antitripsina), en las bases. El **paraseptal** no es «el más grave con fibrosis»: está junto a la pleura y forma **bullas** (neumotórax). La **hipercapnia** y la **poliglobulia** precoces son del **bronquítico**; el enfisematoso mantiene la PaCO2 normal hasta etapas avanzadas. El edema agudo de pulmón **no** es un signo radiológico de hipertensión pulmonar. Y en la EPOC no hay que asociar «siempre» el β2 a un corticoide: los corticoides inhalados se reservan para las exacerbaciones frecuentes.' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación GOLD de la obstrucción (con VEF1/CVF < 0,70 post-broncodilatador)',
          head: ['Grado', 'Gravedad', 'VEF1 (% del teórico)'],
          filas: [
            ['GOLD 1', 'Leve', '**≥ 80 %**'],
            ['GOLD 2', 'Moderada', '**50–79 %**'],
            ['GOLD 3', 'Grave', '**30–49 %**'],
            ['GOLD 4', 'Muy grave', '**< 30 %** (o < 50 % + insuficiencia respiratoria crónica)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Grupos ABE (síntomas + exacerbaciones) — Marcelo',
          head: ['', 'Pocos síntomas: mMRC 0–1 o CAT < 10', 'Muchos síntomas: mMRC ≥ 2 o CAT ≥ 10'],
          filas: [
            ['0–1 exacerbación moderada (sin internación)', '**A** → un broncodilatador', '**B** → **LABA + LAMA**'],
            ['≥ 2 moderadas o ≥ 1 con internación', '**E** → **LABA + LAMA**', '**E** → LABA + LAMA (± GCI)'],
          ],
        },
        { t: 'valores', titulo: 'Escalas de síntomas', filas: [['**mMRC** (disnea)', '0: solo con ejercicio intenso · 1: al correr o subir una pendiente · 2: camina más lento que sus pares o se detiene · 3: se detiene a los ~100 m · 4: no sale de casa, disnea al vestirse.'], ['**CAT** (impacto)', 'Cuestionario de 8 ítems (tos, esputo, opresión, disnea al subir, actividad, salir de casa, sueño, energía), 0–5 cada uno: ≥ 10 = sintomático.']] },
        { t: 'ojo', text: 'En la foto de Marcelo el grupo E dice «LABA + LABA»: es **LABA + LAMA**. Y GOLD 1 es **≥ 80 %** (no «> 80 %»).' },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Estudios complementarios',
          head: ['Estudio', 'Hallazgo'],
          filas: [
            ['**Espirometría** (obligatoria para el diagnóstico)', '**VEF1/CVF < 0,70 post-broncodilatador** = limitación del flujo **no completamente reversible**; prueba BD con escasa respuesta. Hacerla a todo expuesto con síntomas; control cada ≥ 2 años'],
            ['Rx de tórax', 'Enfisema: hiperclaridad, bullas, ↓ trama, diafragmas planos, corazón en gota. Bronquitis: tórax sucio, ↑ trama, cardiomegalia, HTP'],
            ['**TC** de tórax (cortes finos)', 'Método **definitivo** para confirmar enfisema; no de rutina (discordancias, cirugía de reducción)'],
            ['Gases arteriales', 'Hipoxemia ± hipercapnia (bronquitis precoz, enfisema tardío)'],
            ['Hemograma', '**Poliglobulia** (hipoxemia crónica)'],
            ['α1-antitripsina', 'EPOC en jóvenes, enfisema basal, poco tabaco'],
            ['ECG / ecocardiograma', 'Signos de HTP y cor pulmonale'],
          ],
        },

        { t: 'sec', n: 8 },
        { t: 'clave', titulo: 'Lo único que cambia la evolución (Merlín)', items: ['**Dejar de fumar**', '**Oxigenoterapia crónica** en hipoxemia (≥ 15 h/día): PaO2 ≤ 55 mmHg o SatO2 ≤ 88 % en reposo, o PaO2 55–60 con HTP, cor pulmonale o poliglobulia', '**Cirugía de reducción de volumen** en enfisema seleccionado'] },
        { t: 'paso', titulo: 'Fármacos', items: ['**Broncodilatadores** inhalados (base): **anticolinérgicos** — corta: bromuro de **ipratropio**; larga: **tiotropio** (LAMA) — y **β2 agonistas** — corta: salbutamol; larga: salmeterol, formoterol (LABA). Efectos adversos de β2: temblor, taquicardia.', '**Corticoides inhalados** si hay exacerbaciones frecuentes o respuesta en el VEF1; sistémicos en la exacerbación.', '**Teofilina** (estrecho margen tóxico).', '**Antibióticos** en exacerbaciones con esputo purulento (neumococo, H. influenzae, Moraxella): amoxicilina-clavulánico, cefuroxima, azitromicina, quinolonas.', 'Vacunas antigripal y antineumocócica; rehabilitación respiratoria.'] },
        { t: 'paso', titulo: 'Exacerbación grave', text: 'O2 controlado (SatO2 88–92 %), broncodilatadores, corticoides, antibióticos; **ventilación no invasiva** si hay acidosis con hipercapnia (Ortega).' },
      ],
      oral: '«La EPOC es la obstrucción crónica al flujo aéreo, progresiva e irreversible, debida a bronquitis crónica o enfisema. La bronquitis crónica se define clínicamente por tos y expectoración al menos tres meses al año durante dos años consecutivos; el enfisema, anatomopatológicamente, como el agrandamiento permanente de los espacios aéreos distales al bronquíolo terminal con destrucción de sus paredes. Su causa principal es el tabaco, y la otra demostrada el déficit de alfa-1-antitripsina. El humo activa macrófagos y neutrófilos que liberan proteasas; al inactivarse la antitripsina se destruye la pared alveolar, se pierde la retracción elástica y el aire queda atrapado; en el bronquio hay hiperplasia glandular y más moco, y la hipoxia lleva a hipertensión pulmonar y cor pulmonale. Clínicamente da tos, expectoración y disnea progresiva…»',
      practica: {
        choice: [
          { q: 'Definición de bronquitis crónica:', opciones: ['Tos > 3 semanas', 'Tos y expectoración ≥ 3 meses al año, 2 años consecutivos', 'VEF1/CVF < 0,70', 'Destrucción de paredes alveolares'], ok: 1, por: 'Es una definición clínica; la de enfisema es anatomopatológica.' },
          { q: 'Signo de Hoover:', opciones: ['Retracción de los últimos espacios intercostales', 'Desplazamiento hacia adentro de las últimas costillas en la inspiración', 'Expansión asimétrica', 'Tiraje supraclavicular'], ok: 1, por: 'Lo produce el diafragma aplanado; la retracción intercostal es el signo de Litten.' },
          { q: 'El «soplador rosado» corresponde a:', opciones: ['Bronquitis crónica', 'Enfisema', 'Asma', 'Bronquiectasias'], ok: 1, por: 'Delgado, tórax en tonel, disnea, labios fruncidos, sin cianosis ni poliglobulia tempranas.' },
          { q: 'Criterio espirométrico de EPOC:', opciones: ['VEF1/CVF < 0,70 post-broncodilatador', 'VEF1 mejora 12 %', 'CVF < 80 % con Tiffeneau normal', 'PEF variable > 20 %'], ok: 0, por: 'Obstrucción no completamente reversible, medida después del broncodilatador.' },
          { q: 'Enfisema panacinar se asocia a:', opciones: ['Tabaco en vértices', 'Déficit de α1-antitripsina', 'Asbesto', 'Tuberculosis'], ok: 1, por: 'El centroacinar es el del tabaco; el panacinar, el del déficit de α1-AT.' },
        ],
        desarrollo: [
          { q: 'Explicá la fisiopatología de la EPOC en sus tres territorios.', a: 'Bronquial (hiperplasia glandular, moco, inflamación neutrofílica), parénquima (proteasas vs α1-AT → enfisema, pérdida de retracción elástica, atrapamiento), vascular (vasoconstricción hipóxica → HTP → cor pulmonale).' },
          { q: 'Compará abotagado azul y soplador rosado.', a: 'Ver cuadro: síntoma predominante, hábito, cianosis, gases, poliglobulia, Rx, cor pulmonale.' },
          { q: '¿Qué es el cor pulmonale y por qué aparece?', a: 'Insuficiencia del VD por HTP secundaria a enfermedad respiratoria; la hipoxia contrae las arteriolas pulmonares y se destruye el lecho capilar.' },
          { q: '¿Cómo se clasifica la EPOC?', a: 'GOLD 1–4 por VEF1 (≥ 80, 50–79, 30–49, < 30 %) con VEF1/CVF < 0,70 post-BD; grupos A, B, E por mMRC/CAT y exacerbaciones.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-1 (pp. 573–577; cuadro 36-1-3; fig. 36-1-1 Litten-Hoover) · Instituto Merlín PDF 6 «EPOC» y clases grabadas «EPOC» 1, 2 y 3 · Apunte de Marcelo (EPOC, GOLD, ABE, espirometría) · Apunte de Ortega pp. 101–105.',
    },

    // ═══════════════════════ SÍNDROMES PARENQUIMATOSOS ═══════════════════════
    {
      tema: 'sx-condensacion',
      grupo: 'Síndromes parenquimatosos (condensación)',
      titulo: 'Síndrome de condensación pulmonar · Neumonía típica y atípica',
      porque: [
        'El alvéolo se **llena de exudado** (PMN, líquido, gérmenes) pero el **bronquio sigue permeable**. El parénquima deja de ser heterogéneo (aire + tabiques) y se vuelve **homogéneo**: transmite mejor el sonido y la vibración.',
        'Por eso: **vibraciones ↑**, **matidez**, el ruido de la glotis llega a la pared como **soplo tubario**, la voz se oye clara (**broncofonía, pectoriloquia**) y los alvéolos que se despegan dan **crepitantes**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Síndrome de condensación**: el parénquima se vuelve **homogéneo** porque el **aire alveolar es reemplazado** por líquido o exudado, **con bronquio permeable** y **volumen pulmonar conservado**. **Neumonía**: **inflamación del parénquima pulmonar más allá de los bronquíolos terminales** (exudado alveolar) por la llegada de un **microorganismo** (bacterias, virus, hongos).' },

        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Causas de condensación (Argente, Ortega)', text: '**Neumonía** (la más común), tumores, **hemorragia alveolar**, **edema pulmonar**, infarto pulmonar, neumonitis no infecciosas, absceso (y la atelectasia, que es condensación **con pérdida de volumen**).' },
        {
          t: 'cuadro',
          titulo: 'Gérmenes según el tipo de neumonía (Ortega + Marcelo)',
          head: ['Tipo', 'Gérmenes'],
          filas: [
            ['**Típica** (NAC)', '***Streptococcus pneumoniae*** (neumococo: **el más frecuente**), *H. influenzae* (EPOC, fumadores), *Moraxella catarrhalis*, *S. aureus*'],
            ['**Atípica**', '*Mycoplasma pneumoniae* (jóvenes), *Chlamydophila pneumoniae* y *psittaci*, *Legionella*, *Coxiella burnetii*, **virus** (influenza, VRS, SARS-CoV-2)'],
            ['Aspirativa', 'Gram negativos y **anaerobios** (trastornos de conciencia, deglución, alcohol)'],
            ['Intrahospitalaria', '*Klebsiella*, *Pseudomonas*, *E. coli*, *Enterobacter*, ***S. aureus*** (incluido SAMR)'],
            ['Inmunodeprimidos', 'Hongos (*Aspergillus*, *Histoplasma*, *Pneumocystis*), TBC'],
          ],
        },
        { t: 'paso', titulo: 'Factores de riesgo', text: '**Extremos de la vida** (< 5 y > 65 años), enfermedades crónicas (**EPOC, asma, diabetes**, bronquiectasias, insuficiencia cardíaca), **alcoholismo**, desnutrición, tabaquismo, **inmunodepresión** (neutropenia, VIH, leucemia), trastornos de la deglución.' },
        { t: 'paso', titulo: 'Clasificación por ámbito (Merlín)', text: '**Adquirida en la comunidad** · **hospitalaria** (≥ 48 h de internación) · **asociada a ventilación mecánica** · **asociada a cuidados de la salud**. Por anatomía: **lobar** (todo un lóbulo), **bronconeumonía** (focos peribronquiales) e **intersticial**.' },

        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Vías de llegada del germen (Merlín)', items: ['**Microaspiración** de contenido orofaríngeo (la más frecuente).', '**Inhalación** de aerosoles (Legionella, TBC, virus).', '**Hematógena** desde un foco séptico distante (S. aureus).', '**Contigüidad** o extensión directa de un foco vecino.'] },
        {
          t: 'procedimiento',
          titulo: 'Del germen al signo',
          pasos: [
            'El germen supera las defensas (tos, cilios, macrófago alveolar) → **inflamación alveolar**: migran **PMN** y otros elementos de la sangre al espacio alveolar junto con **exudado** y gérmenes.',
            'Fases clásicas de la neumonía lobar: **congestión** (crepitantes de inicio) → **hepatización roja** (hematíes: esputo herrumbroso) → **hepatización gris** (fibrina y PMN) → **resolución** (crepitantes de retorno).',
            'El alvéolo lleno no ventila pero sigue perfundido → **shunt** y alteración V/Q → **hipoxemia**; el pulmón rígido → respiración **rápida y superficial** (patrón restrictivo).',
            'Si la pleura se inflama → **dolor pleurítico** (puntada de costado) y puede haber **derrame paraneumónico**.',
          ],
        },

        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'Neumonía típica vs atípica (Ortega, Argente, Merlín)',
          head: ['', 'Típica (neumocócica)', 'Atípica'],
          filas: [
            ['Comienzo', '**Brusco, súbito**', '**Insidioso**, gradual, precedido por un cuadro gripal'],
            ['Fiebre', '**39–40 °C con escalofríos**, sudoración, gran compromiso general', '37,5–38 °C, sin escalofríos; cefalea, mialgias, artralgias'],
            ['Tos y esputo', 'Productiva, **herrumbrosa** o purulenta', '**Seca**, persistente, escasa'],
            ['Dolor torácico', '**Puntada de costado** (pleurítico): aumenta con la respiración y la tos, alivia acostado sobre el lado **sano**', 'Retroesternal (por la traqueítis de la tos)'],
            ['Extrapulmonar', 'Facies neumónica, herpes labial', 'Vómitos, diarrea, deterioro general'],
            ['Examen físico', '**Síndrome de condensación completo**', '**Disociación clínico-radiológica**: examen pobre o normal'],
            ['Rx', 'Opacidad **alveolar**, lobar o segmentaria, con **broncograma aéreo**', 'Infiltrado **intersticial**, bilateral, en **bases**'],
            ['Laboratorio', 'Leucocitosis con **neutrofilia** (desviación a la izquierda)', 'Leucocitos normales o linfocitosis'],
          ],
        },
        { t: 'paso', titulo: 'Otros síntomas', text: '**Disnea** (según la extensión), taquipnea, taquicardia, **hemoptisis** posible, **confusión** en ancianos (a veces el único signo), cianosis en casos graves.' },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico del síndrome de condensación',
          head: ['Paso', 'Hallazgo', 'Por qué'],
          filas: [
            ['Inspección', '**Facies neumónica** (eritema malar y **herpes labial** del lado afectado), **taquipnea e hipopnea**, aleteo nasal, tiraje; hemitórax con **menor movilidad**', 'Dolor pleurítico y pulmón rígido'],
            ['Palpación', 'Expansión **↓** del lado enfermo (bases); **vibraciones vocales AUMENTADAS**; piel caliente', 'Parénquima sólido + bronquio permeable = mejor conducción'],
            ['Percusión', '**Matidez o submatidez** con **columna sonora** conservada; submatidez si la lesión es pequeña (pulmón sano interpuesto)', 'Se perdió el aire alveolar'],
            ['Auscultación', 'MV reemplazado por **soplo tubario**; **crepitantes** (inicio y resolución); voz: **broncofonía, pectoriloquia, pectoriloquia áfona**, a veces egofonía', 'El sonido glótico y la voz llegan a la pared; los alvéolos se despegan al final de la inspiración'],
          ],
        },
        { t: 'maniobras', ids: ['vibraciones-vocales', 'torax-percusion', 'torax-auscultacion'] },
        { t: 'final', docente: ROCHA, q: 'Síndromes de condensación: ¿cómo se ven y cómo se diferencian al examen físico? Fisiopatología.', a: 'Condensación = alvéolo lleno con **bronquio permeable**: VV **↑**, matidez, **soplo tubario**, crepitantes, broncofonía, mediastino **central**, Rx con **broncograma aéreo**. Atelectasia = bronquio **tapado**, aire reabsorbido, **pérdida de volumen**: **retracción**, VV **abolidas**, matidez, **silencio auscultatorio**, mediastino **hacia el lado enfermo**, Rx **sin broncograma**. La diferencia fisiopatológica (bronquio abierto o cerrado) explica todos los hallazgos.' },
        { t: 'final', docente: VEGA, q: 'Crepitantes y subcrepitantes.', a: '**Crepitantes**: ruidos agregados **discontinuos, finos, de fin de inspiración**, como frotar un mechón de pelo junto al oído; se producen por el **despegamiento de alvéolos** con exudado o trasudado; **no se modifican con la tos**. Típicos de **neumonía** (inicio y resolución), **edema pulmonar** (bases, bilaterales) y **fibrosis** (secos, «tipo velcro»). **Subcrepitantes** (estertores de burbuja): **discontinuos, más gruesos**, en **ambos tiempos** respiratorios, por aire que burbujea en **secreciones de bronquios** medianos o finos; **se modifican con la tos**. Típicos de **bronquitis**, bronquiectasias, bronconeumonía. La clase de Merlín avisa que muchos profesores usan los otros nombres: crepitantes = estertores **«secos»**; subcrepitantes = estertores **«húmedos», mucosos o de burbuja**.' },

        { t: 'paso', titulo: 'Lo que suma la clase grabada de Merlín', items: ['Pregunta típica del final: **por qué la neumonía es un síndrome de condensación** → porque el aire alveolar es **reemplazado por exudado** con el bronquio permeable.', 'Para que el neumococo cause neumonía suele hacer falta una puerta: **inmunodepresión** o una **infección viral previa** que daña el epitelio. Entra por **inhalación o microaspiración**, el macrófago alveolar no logra destruirlo y el exudado rico en proteínas llena el alvéolo.', 'Neumonía **intrahospitalaria**: aparece **después de las 48–72 h** de internado por otra causa, o en los días que siguen al **alta** (Merlín da el ejemplo de *Pseudomonas*).', 'Atípica: además del cuadro respiratorio pobre, **síntomas digestivos** (vómitos, diarrea) y mialgias; en la Rx, infiltrado **bilateral** en **vidrio esmerilado**, sin el «bloque neumónico» de la típica.', 'Tratamiento ambulatorio que da como ejemplo: **amoxicilina** (± clavulánico) **7–10 días**.'] },
        { t: 'ojo', text: 'Corregí con Argente estas afirmaciones de la clase de neumonía de Merlín: la **puntada de costado** es dolor de la **pleura costal** (nervios **intercostales**); el **frénico** inerva la pleura **diafragmática** y su dolor se refiere al **hombro y cuello**. Las **vibraciones vocales aumentadas** no son exclusivas de la neumonía: aparecen en **toda condensación con bronquio permeable** (y en cavidades grandes). La «C» del CURB-65 es la **confusión** o desorientación nueva, no un Glasgow < 8. Con **2 puntos** se interna en sala y con **≥ 3** se piensa en UTI (no «1 a 2 se interna»). Y llamar «secos» a los crepitantes confunde: en la nomenclatura clásica los **secos** son roncus y sibilancias; los crepitantes son **finos** y los subcrepitantes, **gruesos**. Argente asocia el **herpes labial** a las infecciones neumocócicas, pero no le da lado.' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'CURB-65 (gravedad de la neumonía de la comunidad) — Merlín',
          head: ['Letra', 'Criterio (1 punto cada uno)'],
          filas: [
            ['**C**', '**Confusión** (desorientación nueva)'],
            ['**U**', '**Urea** > 7 mmol/L (≈ 42 mg/dL; BUN > 19–20 mg/dL)'],
            ['**R**', '**Frecuencia respiratoria ≥ 30/min**'],
            ['**B**', '**TA sistólica < 90** o diastólica **≤ 60 mmHg**'],
            ['**65**', 'Edad **≥ 65 años**'],
          ],
        },
        { t: 'valores', titulo: 'Interpretación del CURB-65', filas: [['**0–1**', 'Bajo riesgo → **tratamiento ambulatorio**'], ['**2**', 'Riesgo intermedio → **internación en sala** (o ambulatorio muy controlado)'], ['**3–5**', 'Alto riesgo → **internación**; con 4–5 considerar **UTI**'], ['**CRB-65**', 'Versión sin urea para el consultorio: 0 ambulatorio; ≥ 1 evaluar derivación']] },
        {
          t: 'cuadro',
          titulo: 'Índice de Fine (PSI, *Pneumonia Severity Index*)',
          head: ['Clase', 'Puntos', 'Mortalidad', 'Dónde se trata'],
          filas: [
            ['**I**', 'Sin puntuar: < 50 años, sin comorbilidades ni signos vitales alterados', '~0,1 %', 'Ambulatorio'],
            ['**II**', '≤ 70', '~0,6 %', 'Ambulatorio'],
            ['**III**', '71–90', '~0,9–2,8 %', 'Ambulatorio u **observación breve**'],
            ['**IV**', '91–130', '~8–9 %', '**Internación**'],
            ['**V**', '> 130', '~27–31 %', '**Internación (UTI)**'],
          ],
        },
        { t: 'paso', titulo: 'Qué suma el Fine (20 variables)', items: ['**Demografía**: edad (años; mujer −10), residencia en geriátrico (+10).', '**Comorbilidades**: neoplasia (+30), hepatopatía (+20), insuficiencia cardíaca, ACV y nefropatía (+10 c/u).', '**Examen**: confusión (+20), FR ≥ 30 (+20), TAS < 90 (+20), T° < 35 o ≥ 40 (+15), FC ≥ 125 (+10).', '**Laboratorio e imágenes**: pH < 7,35 (+30), urea alta (+20), Na < 130 (+20), glucemia ≥ 250 (+10), Hto < 30 % (+10), PaO2 < 60 o Sat < 90 % (+10), **derrame pleural** (+10).'] },
        { t: 'ojo', text: 'El CURB-65 está en Merlín (PDF 8). El **índice de Fine no figura en ninguna de tus fuentes escritas** (ni Argente, ni Ortega, ni Merlín, ni Marcelo): los valores de arriba son los del trabajo original de Fine (1997). Para el oral alcanza con saber que **clasifica en 5 clases por mortalidad** y que **I–III van ambulatorio y IV–V se internan**. Se revisará con el video de neumonía de Merlín cuando termine de transcribirse.' },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Estudios',
          head: ['Estudio', 'Qué buscar'],
          filas: [
            ['**Rx de tórax frente y perfil** (gold standard)', 'Típica: opacidad **alveolar** homogénea, lobar/segmentaria, **broncograma aéreo** («calle oscura en nube blanca»), sin pérdida de volumen. Atípica: infiltrado **intersticial**, reticular o en vidrio esmerilado, bilateral'],
            ['Hemograma y reactantes', 'Leucocitosis con **neutrofilia** (bacteriana) o linfocitosis (viral); **VSG** y **PCR** elevadas'],
            ['Esputo', '**Gram y cultivo** con antibiograma'],
            ['Hemocultivos', 'En la neumonía que se interna'],
            ['Gases / oximetría', 'Hipoxemia (gravedad)'],
            ['Urea, glucemia, ionograma', 'Para CURB-65 y Fine'],
            ['TC', 'Casos complicados o Rx dudosa'],
            ['Antígenos urinarios / serologías / PCR', 'Neumococo, Legionella; virus y atípicos'],
          ],
        },
        { t: 'paso', titulo: 'Complicaciones', items: ['**Derrame paraneumónico** («metaneumónico» si aparece después) y **empiema** (pus o gérmenes en el líquido → tubo de drenaje).', '**Absceso** pulmonar (necrosis) · **bacteriemia** (meningitis, endocarditis, pericarditis) · sepsis · **insuficiencia respiratoria**.'] },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento', items: ['**Lugar** según CURB-65 / Fine.', '**Antibiótico empírico** según la sospecha: neumonía típica ambulatoria en el sano → **amoxicilina**; sospecha de atípica → **macrólido** (azitromicina, claritromicina); internado → betalactámico ± macrólido; grave o con comorbilidades → esquemas ampliados.', 'Medidas generales: **O2** si hay hipoxemia, hidratación, antitérmicos, kinesioterapia; control a las 48–72 h.', 'Prevención: vacunas antineumocócica y antigripal.'] },
      ],
      oral: '«El síndrome de condensación es la transformación del parénquima pulmonar en un medio homogéneo porque el aire alveolar es reemplazado por exudado o líquido, con el bronquio permeable y el volumen conservado; su causa más común es la neumonía, que es la inflamación del parénquima más allá de los bronquíolos terminales por la llegada de un microorganismo, sobre todo el neumococo. El germen llega por microaspiración, inhalación, vía hematógena o contigüidad; los alvéolos se llenan de exudado con PMN y, como el bronquio sigue abierto, el pulmón conduce mejor el sonido. La neumonía típica empieza en forma brusca con fiebre alta y escalofríos, tos con esputo herrumbroso y puntada de costado; la atípica es insidiosa, con tos seca y examen pobre. En el examen encuentro expansión disminuida, vibraciones vocales aumentadas, matidez, soplo tubario, crepitantes y broncofonía…»',
      practica: {
        choice: [
          { q: 'En la condensación con bronquio permeable las vibraciones vocales están:', opciones: ['Abolidas', 'Disminuidas', 'Aumentadas', 'Normales'], ok: 2, por: 'El parénquima sólido conduce mejor; si el bronquio estuviera tapado (atelectasia) estarían abolidas.' },
          { q: 'Germen más frecuente de neumonía de la comunidad:', opciones: ['Mycoplasma', 'Streptococcus pneumoniae', 'Klebsiella', 'Pseudomonas'], ok: 1, por: 'El neumococo; Mycoplasma es el típico de la atípica en jóvenes.' },
          { q: 'CURB-65 de 3 indica:', opciones: ['Tratamiento ambulatorio', 'Internación (alto riesgo)', 'Alta inmediata', 'Solo observación domiciliaria'], ok: 1, por: '0–1 ambulatorio, 2 internación en sala, ≥ 3 internación; 4–5 considerar UTI.' },
          { q: 'El broncograma aéreo indica:', opciones: ['Bronquio obstruido', 'Bronquio permeable dentro de alvéolos ocupados', 'Neumotórax', 'Derrame'], ok: 1, por: 'Aire en el bronquio (negro) dentro de la opacidad alveolar (blanca).' },
          { q: 'Crepitantes: señalá lo correcto.', opciones: ['Continuos y musicales', 'Se modifican con la tos', 'Discontinuos, finos, de fin de inspiración', 'Se oyen en ambos tiempos y son gruesos'], ok: 2, por: 'Despegamiento alveolar; no cambian con la tos (los subcrepitantes sí).' },
          { q: 'Fine clase IV–V:', opciones: ['Ambulatorio', 'Internación', 'Observación 24 h siempre', 'No requiere antibiótico'], ok: 1, por: 'I–III ambulatorio (III observación breve); IV–V internación.' },
        ],
        desarrollo: [
          { q: 'Definí síndrome de condensación y explicá cada hallazgo del examen físico.', a: 'Reemplazo del aire alveolar con bronquio permeable; VV ↑, matidez, soplo tubario, crepitantes, broncofonía — por conducción del sonido a través del parénquima homogéneo.' },
          { q: 'Compará neumonía típica y atípica.', a: 'Ver cuadro: comienzo, fiebre, esputo, dolor, examen, Rx, laboratorio, gérmenes.' },
          { q: '¿Cómo estratificás la gravedad de una neumonía?', a: 'CURB-65 (confusión, urea, FR ≥ 30, TAS < 90/TAD ≤ 60, ≥ 65 años) y Fine/PSI (5 clases por mortalidad).' },
          { q: 'Diferenciá crepitantes de subcrepitantes.', a: 'Crepitantes: finos, fin de inspiración, despegamiento alveolar, no cambian con la tos. Subcrepitantes: gruesos, ambos tiempos, secreciones bronquiales, cambian con la tos.' },
          { q: '¿Qué complicaciones tiene la neumonía?', a: 'Derrame paraneumónico, empiema, absceso, bacteriemia, sepsis, insuficiencia respiratoria.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-2 (pp. 578–580; caso 36-2-1) · Instituto Merlín PDF 8 «Neumonía» (CURB-65) y clase grabada «Neumonía» · Diapositivas de Marcelo «Sx parenquimatoso» · Apunte de Ortega pp. 109–111. Fine (PSI): Fine MJ et al., NEJM 1997 (no figura en las fuentes de la cátedra).',
    },
    {
      tema: 'sx-atelectasia',
      grupo: 'Síndromes parenquimatosos (condensación)',
      titulo: 'Síndrome atelectásico',
      porque: [
        'Si se **tapa el bronquio**, el aire atrapado en los alvéolos **se reabsorbe** (en ~18–24 h) y el pulmón **se colapsa**: **pierde volumen** y **tira** del mediastino, la tráquea y el diafragma hacia ese lado.',
        'Con el bronquio tapado no pasan ni el aire ni la voz: **VV abolidas** y **silencio auscultatorio**, aunque el pulmón esté sólido (mate). Es la diferencia con la neumonía.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Disminución o **pérdida del volumen** de un segmento, lóbulo o pulmón entero por **colapso alveolar**, con **reabsorción** del aire (no reemplazo, como en la condensación); la circulación está conservada.' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Mecanismos y causas (Argente, Ortega, Merlín)',
          head: ['Tipo', 'Mecanismo', 'Causas'],
          filas: [
            ['**Obstructiva** (por reabsorción) — la más frecuente', 'Obstrucción **completa** de un bronquio mediano o grande', 'Intrínseca: **tumor** endobronquial, **tapón mucoso** (asma, posoperatorio), **cuerpo extraño**, coágulo. Extrínseca: **adenopatías**, tumores mediastínicos, aneurisma'],
            ['Por **relajación** (pasiva)', 'Se pierde la presión pleural negativa', '**Derrame pleural**, **neumotórax**'],
            ['Por **compresión**', 'Masa que comprime el parénquima', 'Tumores, bullas, **elevación diafragmática** (ascitis, distensión abdominal)'],
            ['**Cicatrizal**', 'Fibrosis que retrae', '**TBC** crónica, fibrosis pulmonar'],
            ['**Adhesiva**', 'Falta de **surfactante**', 'Prematuros (membrana hialina), distrés'],
          ],
        },

        { t: 'sec', n: 3 },
        { t: 'procedimiento', titulo: 'Atelectasia obstructiva paso a paso', pasos: ['Se ocluye el bronquio → el gas alveolar (O2 y N2) **pasa a la sangre** y no se repone → en **18–20 h** (Merlín) los alvéolos colapsan.', 'El lóbulo pierde volumen → **tracción** de las estructuras móviles: mediastino, tráquea, hemidiafragma, cisuras y costillas **hacia el lado afectado**; el resto del pulmón se **hiperinsufla** (compensador).', 'Alvéolos perfundidos pero sin ventilar → **shunt** → hipoxemia; la **vasoconstricción hipóxica** desvía la sangre a zonas ventiladas y atenúa la hipoxemia.', 'La secreción retenida distal se puede **sobreinfectar** (fiebre).'] },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Clínica (depende de la extensión, la velocidad de instalación y la causa)', items: ['Puede ser **asintomática** si es pequeña o lenta.', '**Disnea**, **tos** (defensiva, intenta movilizar el obstáculo), **dolor torácico** o pleurítico.', 'Taquicardia, **cianosis** en la masiva aguda; **estridor** si se estrecha la vía aérea.', '**Hemoptisis** (cuerpo extraño, tumor); **fiebre** si se sobreinfecta.'] },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico de la atelectasia obstructiva',
          head: ['Paso', 'Hallazgo'],
          filas: [
            ['Inspección', '**Retracción del hemitórax** (y de los espacios intercostales, hueco supraclavicular), **hipomovilidad** del lado afectado, polipnea, tiraje, cianosis'],
            ['Palpación', '**Expansión ↓ o abolida**, **vibraciones vocales ↓ o ABOLIDAS**, tráquea desviada **hacia el lado enfermo**'],
            ['Percusión', '**Matidez** (con columna sonora)'],
            ['Auscultación', '**Silencio auscultatorio** (MV abolido)'],
          ],
        },
        { t: 'ojo', text: 'Si la atelectasia **no es obstructiva** (bronquio permeable): por **compresión** se oye **soplo tubario**; por **relajación** (junto a un derrame o neumotórax) soplo **pleurítico o anfórico**, con pectoriloquia, egofonía o voz anfórica (Argente).' },
        {
          t: 'cuadro',
          titulo: 'Atelectasia vs neumotórax vs neumotórax a tensión — pregunta del Dr. De la Vega',
          head: ['', 'Atelectasia', 'Neumotórax simple', 'Neumotórax a tensión'],
          filas: [
            ['Qué hay', 'Pulmón **colapsado sin aire**, bronquio tapado', '**Aire en la pleura**', 'Aire que **entra y no sale** (válvula)'],
            ['Volumen del hemitórax', '**Retraído**', 'Normal o abovedado', '**Abovedado**, EIC ensanchados'],
            ['Tráquea y mediastino', '**Hacia el lado enfermo**', 'En su lugar', '**Hacia el lado sano**'],
            ['VV', 'Abolidas', 'Disminuidas o abolidas', 'Abolidas'],
            ['Percusión', '**Mate**', '**Hipersonora** / timpánica', 'Hipersonora'],
            ['Auscultación', 'Silencio', 'MV ↓; soplo anfórico si es completo', 'MV abolido'],
            ['Hemodinamia', 'Estable', 'Estable', '**Hipotensión, taquicardia, ingurgitación yugular, shock**'],
            ['Conducta', 'Tratar la causa (broncoscopia)', 'Observación o drenaje', '**Emergencia**: descompresión con aguja y tubo pleural'],
          ],
        },
        { t: 'final', docente: VEGA, q: 'Atelectasia: diferenciala del neumotórax y del neumotórax a tensión.', a: 'Las tres abolen o disminuyen las vibraciones y el murmullo, pero: la **atelectasia** es **mate** y **retrae** (tráquea hacia el lado enfermo); el **neumotórax** es **hipersonoro**; el **neumotórax a tensión** es hipersonoro, **empuja** el mediastino al lado sano y da **shock** (hipotensión, taquicardia, ingurgitación yugular): se descomprime sin esperar la radiografía.' },

        { t: 'sec', n: 6 },
        { t: 'paso', titulo: 'Clasificación', items: ['Por mecanismo (cuadro del paso 2).', 'Por extensión: **laminar** (subsegmentaria), **segmentaria**, **lobar**, **pulmonar total** (masiva).', 'Por evolución: **aguda** (predomina el desplazamiento del mediastino y diafragma) o **crónica** (predomina la hiperinsuflación compensadora).'] },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Signos radiológicos (Ortega + Merlín)',
          head: ['Directos', 'Indirectos'],
          filas: [
            ['**Desplazamiento de la cisura** interlobar', '**Elevación del hemidiafragma** homolateral'],
            ['**Opacidad sin broncograma aéreo**', '**Desviación de tráquea y mediastino hacia el lado afectado** (signo de Holzknecht-Jacobson)'],
            ['**Apelotonamiento** broncovascular', '**Retracción** y aproximación de las costillas; desplazamiento del hilio'],
            ['', '**Hiperinsuflación compensadora** del resto del pulmón; **signo del raquis desnudo** (vértebras visibles en atelectasia del lóbulo inferior izquierdo)'],
          ],
        },
        { t: 'ojo', text: 'En la clase grabada de atelectasia, Merlín la llama «la novia celosa porque se trae todo» (bien: la atelectasia **atrae** tráquea, mediastino y diafragma **hacia el lado enfermo**), pero en el mismo razonamiento y al mostrar la Rx dice que la tráquea y el mediastino se van **hacia el lado sano** y que las costillas quedan «horizontalizadas». Es al revés: en la atelectasia todo se desplaza **hacia el lado afectado**, los espacios intercostales se **estrechan** y las costillas se **aproximan**. Lo que se va hacia el lado sano es el **derrame grande** y el **neumotórax a tensión**. La pregunta de examen que remarca es la diferencia con la neumonía: **reabsorción** del aire con **volumen reducido** y **vibraciones abolidas** (atelectasia) frente a **reemplazo** con volumen conservado y **vibraciones aumentadas** (neumonía).' },
        { t: 'paso', titulo: 'Otros estudios', text: '**TC** de tórax (causa, masa, adenopatías) y **fibrobroncoscopia** (ve y toma biopsia de la lesión endobronquial, extrae cuerpos extraños o tapones) — Argente caso 36-2-2.' },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento', items: ['**Tratar la causa**: broncoscopia para extraer cuerpo extraño o tapón, tratamiento del tumor, drenaje del derrame o neumotórax.', '**Kinesioterapia** respiratoria, movilización precoz, inspirometría incentivada (posoperatorio), aspiración de secreciones, O2 si hay hipoxemia; antibiótico si se sobreinfecta.'] },
      ],
      oral: '«La atelectasia es la disminución o pérdida del volumen de un segmento, lóbulo o pulmón por colapso alveolar con reabsorción del aire. El mecanismo más frecuente es la obstrucción completa de un bronquio por un tumor, un tapón mucoso o un cuerpo extraño; también puede ser por relajación, en un derrame o neumotórax, por compresión, cicatrizal o adhesiva por falta de surfactante. Al taparse el bronquio el aire se reabsorbe en unas 18 a 20 horas, el lóbulo colapsa y tracciona el mediastino y el diafragma hacia su lado. Al examen hay retracción del hemitórax, expansión disminuida, vibraciones vocales abolidas, matidez y silencio auscultatorio, con la tráquea desviada hacia el lado enfermo…»',
      practica: {
        choice: [
          { q: 'En la atelectasia obstructiva, la tráquea se desvía:', opciones: ['Hacia el lado sano', 'Hacia el lado enfermo', 'No se desvía', 'Hacia adelante'], ok: 1, por: 'El pulmón que pierde volumen tracciona; derrame grande y neumotórax a tensión empujan al lado sano.' },
          { q: 'Hallazgo auscultatorio típico de atelectasia obstructiva:', opciones: ['Soplo tubario', 'Silencio auscultatorio', 'Soplo anfórico', 'Crepitantes'], ok: 1, por: 'El bronquio tapado no transmite: VV abolidas y silencio.' },
          { q: 'Signo radiológico directo de atelectasia:', opciones: ['Broncograma aéreo', 'Desplazamiento de la cisura', 'Línea de Damoiseau', 'Línea pleural visceral'], ok: 1, por: 'Directos: cisura desplazada, opacidad sin broncograma, apelotonamiento vascular.' },
          { q: 'La atelectasia por relajación se produce por:', opciones: ['Cuerpo extraño', 'Derrame pleural o neumotórax', 'Falta de surfactante', 'Fibrosis'], ok: 1, por: 'Pierde la presión pleural negativa y el pulmón se retrae.' },
        ],
        desarrollo: [
          { q: 'Definí atelectasia y clasificá sus mecanismos.', a: 'Pérdida de volumen por colapso alveolar con reabsorción del aire. Obstructiva, relajación, compresión, cicatrizal, adhesiva.' },
          { q: '¿Cómo diferenciás atelectasia de condensación?', a: 'Bronquio tapado vs abierto: VV abolidas vs aumentadas, silencio vs soplo tubario, retracción y mediastino hacia el lado vs volumen conservado, Rx sin vs con broncograma.' },
          { q: 'Diferenciá atelectasia, neumotórax y neumotórax a tensión.', a: 'Ver cuadro: percusión, mediastino, hemodinamia, conducta.' },
          { q: 'Enumerá los signos radiológicos de atelectasia.', a: 'Directos: cisura, opacidad sin broncograma, apelotonamiento. Indirectos: diafragma elevado, mediastino y tráquea hacia el lado, retracción costal, hiperinsuflación compensadora, raquis desnudo.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-2 (pp. 578–580; caso 36-2-2) · Instituto Merlín PDF 9 «Atelectasia» y clase grabada · Diapositivas de Marcelo «Sx parenquimatoso» · Apunte de Ortega pp. 111–112.',
    },

    // ═══════════════════════ SÍNDROMES PLEURALES ═══════════════════════
    {
      tema: 'sx-derrame',
      grupo: 'Síndromes pleurales',
      titulo: 'Síndrome de derrame pleural',
      porque: [
        'El líquido pleural se **filtra en la pleura parietal** (gradiente neto ~9 cm H2O) y se **reabsorbe en la visceral** (~10 cm H2O) y por los linfáticos. Si sube la hidrostática, baja la oncótica, se inflama la pleura o falla el drenaje linfático, se **acumula**.',
        'El líquido cae a la zona **declive** y **separa el pulmón de la pared**: abole vibraciones y murmullo y da **matidez**. En su borde superior el pulmón está **comprimido** (condensado): ahí aparecen **soplo pleurítico, egofonía** y VV aumentadas.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Acumulación **anormal de líquido** en el espacio pleural, **por encima de los ~25 mL** normales, por desequilibrio entre su **formación y su reabsorción**. Se detecta al examen con **> 300–400 mL** en el adulto (Merlín: > 400 mL; 120 mL en niños).' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Etiología: trasudados y exudados (Argente cuadro 36-3-2)',
          head: ['TRASUDADO (pleura sana, problema de presiones)', 'EXUDADO (pleura enferma)'],
          filas: [
            ['**↑ presión hidrostática**: **insuficiencia cardíaca** (la causa más frecuente de derrame; bilateral o derecho), pericarditis constrictiva, obstrucción de la vena cava superior', '**Infecciones**: **neumonía** (paraneumónico: el exudado más frecuente) → **empiema**; **TBC** (unilateral, PPD +); micosis'],
            ['**↓ presión oncótica**: **síndrome nefrótico**, **cirrosis** (derecho, con ascitis), hipoalbuminemia', '**Neoplasias** (40 %): **cáncer de pulmón** (unilateral), **metástasis de mama** (bilateral), linfomas, **mesotelioma** (asbesto)'],
            ['Otros: diálisis peritoneal, **síndrome de Meigs** (tumor de ovario + ascitis + hidrotórax), urinotórax, mixedema, edema ex vacuo', '**TEP**, **colagenopatías** (LES, AR), **pancreatitis** (izquierdo), absceso subfrénico, posquirúrgico, fármacos, **hemotórax**, **quilotórax**'],
          ],
        },

        { t: 'sec', n: 3 },
        {
          t: 'valores',
          titulo: 'Las fuerzas de Starling en la pleura (Argente fig. 36-3-4; en cm H2O)',
          filas: [
            ['**Pleura parietal** (arterias intercostales, sistémicas)', 'Hidrostática capilar **30** − pleural (**−5**) = **35** hacia la pleura. Oncótica: plasma **34** − líquido pleural **8** = **26** hacia el capilar. **Neto: 35 − 26 = 9 → FILTRA** líquido hacia el espacio pleural.'],
            ['**Pleura visceral** (arterias pulmonares, baja presión)', 'Hidrostática **11** − (−5) = **16**. Oncótica neta **26**. **Neto: 26 − 16 = 10 → REABSORBE**.'],
            ['Saldo', 'Como los gradientes son parecidos, lo decide la **resistencia de las membranas**: la visceral, más vascularizada, reabsorbe más de lo que filtra la parietal → el espacio queda casi vacío. Los **linfáticos** de la pleura parietal drenan el resto.'],
          ],
        },
        { t: 'paso', titulo: 'Cuatro mecanismos de acumulación', items: ['**↑ presión hidrostática** (IC) → trasudado, **pasivo**.', '**↓ presión oncótica** (nefrótico, cirrosis) → trasudado, pasivo.', '**↑ permeabilidad** de la pleura inflamada (infección, tumor) → exudado, **activo**.', '**Bloqueo del drenaje linfático** (tumor, quilotórax) → exudado.'] },
        { t: 'ojo', text: 'Conclusión de Argente: **trasudado → pensá en una enfermedad sistémica**; **exudado → enfermedad que afecta directamente la pleura**.' },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Síntomas', items: ['Pequeños: **asintomáticos** (hallazgo radiológico).', '**Disnea**: proporcional al tamaño y a la causa (más intensa en la IC).', '**Tos seca, irritativa** (inflamación pleural o compresión bronquial).', '**Dolor pleurítico** (puntada de costado): intenso, localizado, empeora con la tos, el estornudo y la inspiración profunda; aparece con la **pleuritis** y **desaparece cuando se instala el derrame** (las hojas dejan de rozar). Solo la **pleura parietal** tiene inervación; la diafragmática da **dolor referido al hombro**.', 'Fiebre si hay infección (empiema).'] },
        { t: 'paso', titulo: 'Anamnesis orientada a la causa (Argente)', text: 'Disnea, ortopnea, palpitaciones (**IC**) · hepatitis B o alcohol (**cirrosis**) · edemas, diabetes (**nefrótico**) · contacto con **TBC** · **tabaco y pérdida de peso** (neoplasia) · **asbesto** · dolores articulares (**colagenopatía**) · fármacos · várices, reposo, cirugía, embarazo, anticonceptivos (**TEP**) · **trauma** (hemotórax).' },
        { t: 'clave', titulo: 'Lo que Merlín pide de memoria (clases grabadas «Derrame pleural» 2–4)', items: ['Las tres serosas: **pleura, pericardio y peritoneo**.', 'Trasudado = proceso **pasivo** por una enfermedad **sistémica** (IC, cirrosis, nefrótico); exudado = proceso **activo** de la **pleura** (infección, TBC, neoplasia).', 'Tener a mano **varias causas de cada uno**: lo preguntan (cuadro del paso 2).', 'Algoritmo: Rx frente y perfil → si es dudosa, **decúbito lateral** → si sigue negativa, **ecografía** (derrames pequeños).', 'Se punza un derrame **> 10 mm en el decúbito lateral sin causa aparente**, o el de una **IC unilateral** que no responde al diurético.'] },
        { t: 'ojo', text: 'Corregí con Argente estos datos de las clases de derrame de Merlín: 200–400 mL **no** es un derrame «masivo»; es lo que hace falta para que **se vea en la Rx de frente y al examen**. Masivo es el que ocupa casi todo el hemitórax (> 1.500 mL) y desplaza el **mediastino** (no «el esternón») hacia el lado sano. La pleura **costal** duele por los nervios **intercostales**; el **frénico** lleva el dolor de la pleura **diafragmática** al hombro. El exudado no se debe a que «se producen más proteínas»: la pleura inflamada se vuelve **más permeable** y deja pasar proteínas, o se **bloquea el drenaje linfático**. Y la línea de **Damoiseau** es el límite superior de **cualquier derrame libre** de mediano tamaño, no solo del masivo.' },
        { t: 'final', docente: ORTEGA, q: 'Síndrome pleurítico.', a: 'Es la **inflamación de la pleura sin derrame** (pleuritis seca) o la etapa previa al derrame: **dolor en puntada de costado** que aumenta con la inspiración y la tos, respiración superficial con **inmovilidad** del hemitórax, decúbito sobre el lado **sano** al principio, y el signo clave a la palpación y auscultación: el **frote pleural** (ruido de cuero nuevo, en ambos tiempos, que no cambia con la tos y desaparece al instalarse el derrame).' },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico del derrame (Ortega + Argente + Marcelo)',
          head: ['Paso', 'Hallazgo'],
          filas: [
            ['Inspección', '**Decúbito** primero sobre el **lado sano** (evita el roce doloroso) y luego sobre el **lado enfermo** (deja libre el pulmón sano); **abovedamiento** del hemitórax si es voluminoso; ↓ movilidad; **taquipnea e hipopnea**'],
            ['Palpación', '**Expansión ↓**; **VV ABOLIDAS** en la zona del derrame y **aumentadas en su límite superior** (pulmón comprimido); **frote** en pleuritis y derrames pequeños'],
            ['Percusión', '**Matidez hídrica** cuyo límite superior **asciende de la columna a la axila y baja hacia adelante** (**curva parabólica de Damoiseau-Ellis**); **signo del desnivel** (se desplaza con la posición si el derrame es libre); la **columna se vuelve mate**; en los izquierdos **desaparece el espacio semilunar de Traube**'],
            ['Auscultación', 'Frote al inicio; **MV ↓ o abolido**; en el **límite superior**: **soplo pleurítico** (suave, lejano, **espiratorio**), **egofonía** (voz temblorosa, «balido de cabra») y **pectoriloquia áfona**'],
          ],
        },
        { t: 'ojo', text: 'La clase grabada de Merlín lo marca como **pregunta de examen**: la **columna vertebral es normalmente sonora** y se vuelve **mate a la altura del derrame** cuando el líquido está **libre** (no tabicado). El soplo pleurítico se ausculta **por encima del líquido**, en la espiración, con tonalidad de «e»; el signo del desnivel te dice dónde buscarlo.' },
        { t: 'maniobras', ids: ['torax-percusion', 'vibraciones-vocales'] },
        { t: 'final', docente: VEGA, q: 'Derrame pleural.', a: 'Empezá por la definición (acumulación anormal de líquido > 25 mL), los mecanismos (Starling: ↑ hidrostática, ↓ oncótica, ↑ permeabilidad, bloqueo linfático) y la división en trasudado y exudado; seguí con la clínica (disnea, tos seca, dolor pleurítico que desaparece al instalarse el líquido), el examen (VV abolidas, matidez con curva de Damoiseau, signo del desnivel, MV abolido, soplo pleurítico y egofonía en el borde) y cerrá con la Rx, la **toracocentesis** y los **criterios de Light**.' },

        { t: 'sec', n: 6 },
        { t: 'paso', titulo: 'Clasificaciones', items: ['Por el líquido: **trasudado / exudado** (Light) y formas especiales: **empiema** (pus), **hemotórax** (Hto > 50 % del sanguíneo), **quilotórax** (linfa), **seudoquilotórax** (colesterol).', 'Por tamaño (Rx): **pequeño** (< 200 mL: solo borra el seno costofrénico posterior en el perfil), **mediano**, **masivo** (> 1.500 mL: desplaza el mediastino al lado opuesto).', 'Por distribución: **libre** o **tabicado** (loculado); uni- o **bilateral** (anasarca); **intercisural** («tumor fantasma» de la IC).', 'Paraneumónico **no complicado / complicado** (pus o gérmenes → empiema → drenaje).'] },
        { t: 'cuadro', titulo: 'Hemotórax por grados (Marcelo)', head: ['Grado', 'Nivel en la Rx'], filas: [['1', 'Hasta el **4.º arco costal anterior**'], ['2', 'Entre el **2.º y el 4.º** arco costal anterior'], ['3', '**Por encima del 2.º** arco costal anterior']] },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Imágenes (Argente fig. 36-3-7: Rx → decúbito lateral → ecografía o TC)',
          head: ['Estudio', 'Qué muestra'],
          filas: [
            ['**Rx de frente y perfil**', 'Opacidad **homogénea** que borra el contorno diafragmático, con **límite superior cóncavo** (línea de **Damoiseau**); < 200 mL solo **borra el seno costofrénico posterior** (perfil); > 1.500 mL **desplaza el mediastino al lado opuesto**; sin broncograma'],
            ['Rx en **decúbito lateral** (rayo horizontal)', 'El líquido libre se desplaza a la zona declive'],
            ['**Ecografía pleural**', 'Detecta **≥ 10 mL** y tabicaciones; **marca el sitio de punción**'],
            ['**TC**', 'Distingue lesión **pleural vs parenquimatosa**; busca la causa'],
          ],
        },
        { t: 'ojo', text: 'Todos los derrames se punzan **salvo** los de una **anasarca con causa conocida** (IC, nefrótico, cirrosis) que evolucionan como se espera con el tratamiento (Argente). La toracocentesis y el análisis del líquido están en el tema siguiente.' },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento', items: ['**De la causa** (diuréticos en la IC, antibióticos en el paraneumónico, tuberculostáticos, etc.).', '**Toracocentesis evacuadora** si es masivo con disnea (sin evacuar más de 1,5–2 L por vez: edema ex vacuo).', '**Tubo de drenaje pleural** en el **empiema** (pus, Gram +, pH < 7, glucosa < 60) y en el hemotórax.', '**Pleurodesis** (sellado pleural químico) en los derrames malignos recidivantes.'] },
      ],
      oral: '«El derrame pleural es la acumulación anormal de líquido en el espacio pleural, por encima de los 25 mililitros normales, por un desequilibrio entre su formación en la pleura parietal y su reabsorción en la visceral y los linfáticos. Se produce por aumento de la presión hidrostática, como en la insuficiencia cardíaca, que es su causa más frecuente; por descenso de la oncótica, como en el nefrótico o la cirrosis, y estos dos dan trasudados; o por aumento de la permeabilidad de una pleura enferma o bloqueo linfático, como en la neumonía, la tuberculosis o el cáncer, que dan exudados. Da disnea, tos seca y dolor pleurítico que desaparece cuando se instala el líquido. Al examen el paciente se acuesta primero sobre el lado sano y luego sobre el enfermo; hay expansión disminuida, vibraciones abolidas, matidez con curva de Damoiseau y signo del desnivel, murmullo abolido y, en el límite superior, soplo pleurítico y egofonía…»',
      practica: {
        choice: [
          { q: 'Causa más frecuente de derrame pleural:', opciones: ['Neumonía', 'Insuficiencia cardíaca', 'Cáncer de pulmón', 'TBC'], ok: 1, por: 'IC (trasudado). El exudado más frecuente es el paraneumónico.' },
          { q: 'En el derrame, las VV en el límite superior están:', opciones: ['Abolidas', 'Aumentadas', 'Normales', 'Ausentes siempre'], ok: 1, por: 'El pulmón comprimido en el borde se comporta como una condensación.' },
          { q: 'El dolor pleurítico del derrame:', opciones: ['Aumenta a medida que crece el derrame', 'Desaparece cuando se instala el líquido', 'Es visceral y sordo', 'No varía con la respiración'], ok: 1, por: 'El líquido separa las hojas y dejan de rozar.' },
          { q: 'Volumen mínimo que se ve en la Rx de perfil (seno costofrénico posterior):', opciones: ['10 mL', '< 200 mL', '1.500 mL', '3 L'], ok: 1, por: 'Argente: < 200 mL solo borran el seno posterior; la eco detecta 10 mL.' },
          { q: 'Gradiente neto en la pleura parietal:', opciones: ['Reabsorbe 10 cm H2O', 'Filtra 9 cm H2O', 'Filtra 35 cm H2O', 'Es 0'], ok: 1, por: '35 de hidrostática neta − 26 de oncótica neta = 9 hacia el espacio pleural.' },
        ],
        desarrollo: [
          { q: 'Explicá las fuerzas de Starling en la pleura con números.', a: 'Parietal: 30 − (−5) = 35; oncótica 34 − 8 = 26 → filtra 9. Visceral: 11 − (−5) = 16; oncótica 26 → reabsorbe 10. Decide la resistencia de las membranas; la visceral reabsorbe más.' },
          { q: 'Describí el examen físico del derrame y explicá cada signo.', a: 'Ver cuadro: decúbito, abovedamiento, VV abolidas y ↑ en el borde, matidez de Damoiseau, desnivel, Traube, MV abolido, soplo pleurítico, egofonía.' },
          { q: 'Causas de trasudado y de exudado.', a: 'Trasudado: IC, nefrótico, cirrosis, Meigs, diálisis. Exudado: neumonía, TBC, cáncer, TEP, LES/AR, pancreatitis.' },
          { q: '¿Qué es el síndrome pleurítico?', a: 'Pleuritis seca: dolor en puntada de costado, inmovilidad del hemitórax, frote pleural.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-3 (pp. 586–590; fig. 36-3-4 y 36-3-7) · Instituto Merlín PDF 10 «Derrame pleural» y clases grabadas «Derrame pleural» 2–4 · Apunte de Marcelo (sx pleural, derrame, hemotórax) · Apunte de Ortega pp. 117–120.',
    },
    {
      tema: 'liquido-pleural',
      grupo: 'Síndromes pleurales',
      titulo: 'Líquido pleural: toracocentesis, criterios de Light, trasudado vs exudado',
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Toracocentesis**: punción del espacio pleural para obtener líquido con fines **diagnósticos** (análisis fisicoquímico, citológico y microbiológico) y/o **terapéuticos** (evacuar derrames masivos que dan disnea). El **análisis del líquido** clasifica el derrame en **trasudado o exudado** (criterios de Light) y orienta la causa.' },

        { t: 'sec', n: 2, titulo: 'Indicaciones y contraindicaciones' },
        { t: 'paso', titulo: 'Indicaciones', items: ['**Derrame sin causa clara** (Argente): todo derrame se punza salvo la anasarca de causa conocida que responde al tratamiento.', 'Merlín: derrame **> 10 mm** en la Rx sin causa; IC con derrame **unilateral**, **sin respuesta a diuréticos** o > 48 h.', '**Evacuadora** en derrames masivos con disnea; alivio inicial del **neumotórax hipertensivo** (Ortega).'] },
        { t: 'paso', titulo: 'Contraindicaciones (Argente, Ortega)', items: ['**Trastornos de coagulación** no corregibles (tiempo > 2 veces el normal) y **plaquetopenia** (< 25.000–50.000).', 'Derrame muy pequeño (< 1 cm), infección de la piel en el sitio, ventilación mecánica (relativa).'] },

        { t: 'sec', n: 3, titulo: 'Fisiopatología: por qué trasudado y exudado son distintos' },
        { t: 'paso', titulo: 'Fundamento', items: ['**Trasudado**: pleura **sana**, el líquido sale **pasivamente** por un problema de **presiones** → ultrafiltrado del plasma: **pocas proteínas, poca LDH, pocas células**.', '**Exudado**: pleura **enferma** (inflamada, infectada, tumoral) que se vuelve **permeable** o tiene el drenaje linfático bloqueado → líquido **rico en proteínas, LDH y células**.'] },

        { t: 'sec', n: 5, titulo: 'Técnica de la toracocentesis (procedimiento)' },
        {
          t: 'procedimiento',
          titulo: 'Paso a paso — pregunta de la Dra. Rocha',
          pasos: [
            '**Explicar** y firmar el consentimiento; premedicación con **atropina 0,5–1 mg SC 20–30 min antes** para evitar reflejos vagales (Argente).',
            '**Posición**: paciente **sentado**, inclinado hacia adelante, con los **brazos apoyados** sobre una mesa o el respaldo de una silla (**posición de jockey**, Ortega).',
            '**Sitio**: el más **declive** del área mate, en la **pared posterolateral**: **línea axilar posterior, 7.º–8.º espacio intercostal**, por debajo de la punta de la escápula y por encima del diafragma (guiar con **ecografía** si es pequeño o tabicado).',
            '**Antisepsia**, campos estériles y **anestesia local** con lidocaína por planos hasta la costilla.',
            'La aguja entra **perpendicular** y **por el borde SUPERIOR de la costilla inferior**, porque el **paquete vasculonervioso intercostal** (vena, arteria, nervio) corre por el **borde inferior** de cada costilla.',
            'Se aspira el líquido y se reparte en los tubos; si es evacuadora, se conecta a un sistema cerrado.',
            'Control posterior: **Rx de tórax** (neumotórax), signos vitales.',
          ],
          interpreta: [
            '**¿Por qué ahí?** Porque el líquido libre cae a la zona más **declive** (posterior y basal) y el 7.º–8.º EIC evita el **diafragma, el hígado y el bazo**; por el borde superior de la costilla se evita el paquete intercostal.',
            '**¿Cuánto se saca?** Para diagnóstico alcanzan **50–100 mL**. En la evacuadora **no más de 1–1,5 L por vez** (Argente: el **edema pulmonar ex vacuo** aparece al evacuar **> 1,5–2 L**). Argente además aconseja **no evacuar todo**, por si hace falta una biopsia pleural.',
            '**¿Qué se hace con los frascos?** Marcelo: **tres tubos** → **bioquímico** (fisicoquímico: proteínas, LDH, glucosa, pH, amilasa, lípidos), **microbiológico** (Gram, cultivo para aerobios, anaerobios, micobacterias y hongos; ADA) y **anatomopatológico / citológico** (células neoplásicas, recuento y fórmula). Siempre con **sangre simultánea** para proteínas y LDH séricas (los cocientes de Light).',
            '**Complicaciones**: **neumotórax** (la más frecuente, 10–30 %), reacción vagal (bradicardia, síncope), hemorragia, infección, lesión de hígado o bazo, edema ex vacuo.',
          ],
        },
        { t: 'final', docente: ROCHA, q: 'Toracocentesis («paracentesis» pleural): ¿dónde y por qué ahí? ¿Qué se hace con los frascos? ¿Cuánto se saca?', a: 'Sentado e inclinado hacia adelante (jockey), en la **línea axilar posterior, 7.º–8.º EIC**, la zona más **declive** del derrame y por encima del diafragma, entrando por el **borde superior de la costilla inferior** para no lesionar el **paquete vasculonervioso** que va por el borde inferior. El líquido se manda en **tres frascos**: **fisicoquímico** (proteínas, LDH, glucosa, pH), **microbiológico** (Gram, cultivos, BK, ADA) y **citológico/anatomopatológico**, con **sangre simultánea** para los criterios de Light. Para diagnóstico basta **50–100 mL**; si se evacua, **no más de 1–1,5 L por vez** por el riesgo de **edema ex vacuo** (Argente: > 1,5–2 L).' },

        { t: 'sec', n: 6, titulo: 'Clasificación del líquido: criterios de Light' },
        { t: 'clave', titulo: 'Criterios de Light — es EXUDADO si cumple AL MENOS UNO', items: ['Proteínas pleurales / proteínas séricas **> 0,5**', 'LDH pleural / LDH sérica **> 0,6**', 'LDH pleural **> 2/3 del límite superior normal** de la LDH sérica (**> 200 UI/L**)', 'Si no cumple ninguno → **trasudado**. Sensibilidad **98 %**, especificidad **77 %** (pueden clasificar como exudado hasta un 25 % de trasudados, p. ej., en IC con diuréticos).'] },
        {
          t: 'cuadro',
          titulo: 'Trasudado vs exudado',
          head: ['', 'Trasudado', 'Exudado'],
          filas: [
            ['Mecanismo', 'Pasivo: ↑ hidrostática o ↓ oncótica', 'Activo: ↑ permeabilidad o bloqueo linfático'],
            ['Aspecto', 'Claro, **amarillo pajizo** (citrino)', 'Turbio, purulento, hemorrágico o lechoso'],
            ['Proteínas', '< 3 g/dL; cociente < 0,5', '> 3 g/dL; cociente > 0,5'],
            ['LDH', 'Cociente < 0,6; < 200 UI', 'Cociente > 0,6; > 200 UI'],
            ['Densidad · Rivalta', '< 1.016–1.018 · negativa', '> 1.016–1.018 · positiva'],
            ['Colesterol', '< 60 mg/dL', '> 60 mg/dL; cociente > 0,3–0,4'],
            ['Células', 'Escasas', 'Abundantes (PMN o linfocitos)'],
            ['Causas', 'IC, nefrótico, cirrosis', 'Neumonía, TBC, cáncer, TEP, colagenopatías'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Otros datos del líquido (Argente cap. 38-2 + Ortega)',
          head: ['Parámetro', 'Valor', 'Qué sugiere'],
          filas: [
            ['**Leucocitos**', '> 10.000 · > 25.000', 'Exudado · **empiema**. Predominio PMN: agudo (paraneumónico, TEP); > 50 % mononucleares: crónico (**TBC**, neoplasia, linfoma); eosinófilos: aire o sangre en la pleura, fármacos, parásitos'],
            ['**Hematíes** · hematocrito', '> 100.000/mm³ · **Hto > 50 % del sanguíneo**', 'Trauma, neoplasia, TEP · **hemotórax**'],
            ['**Glucosa**', '**< 60 mg/dL**', '**Empiema**, **TBC**, **artritis reumatoidea**, rotura esofágica, tumor'],
            ['**pH**', 'Normal **7,60** · **< 7,30** · **< 7** (Ortega: < 7,10)', 'Exudado (infección, AR) · **empiema → tubo de drenaje**'],
            ['**Amilasa**', 'Elevada', '**Pancreatitis**, rotura esofágica, tumor'],
            ['**Triglicéridos**', '**> 115 mg/dL** (Sudán +, quilomicrones)', '**Quilotórax** (lesión del conducto torácico, linfoma)'],
            ['**Colesterol**', '**> 1 g/dL** (Sudán −)', '**Seudoquilotórax** (TBC, AR de larga data)'],
            ['**ADA**', '> 40–50 U/L', '**TBC** pleural'],
            ['**Citología**', 'Positiva en ~50–60 %', 'Neoplasia (mejor en adenocarcinoma)'],
            ['Gram y cultivo', 'Positivos', 'Empiema (TBC: cultivo + solo en ~20 %)'],
          ],
        },
        { t: 'ojo', text: 'pH normal: **Argente 7,60**; el apunte de Ortega dice 7,30–7,35. Vale Argente. Empiema para Argente: **pH < 7** (Ortega < 7,10).' },
        { t: 'clave', titulo: 'Perlas de Ortega', items: ['Derrame más frecuente: **IC** (trasudado). Exudado más frecuente: **paraneumónico**.', 'Exudado sanguinolento más frecuente: **tumoral**; primera causa de derrame tumoral: **cáncer de pulmón**.', 'Derrame serosanguinolento → descartar las **tres T**: **tumor, TEP, trauma**.'] },

        { t: 'sec', n: 7, titulo: 'Si el exudado queda sin diagnóstico' },
        { t: 'paso', titulo: 'Biopsia pleural (Argente cap. 37-8)', text: 'Con aguja (**Cope** o **Abrams**) bajo anestesia local, con líquido como reparo: rinde ~**80 % en TBC** (3–5 muestras) y 50–60 % en neoplasias. Material en **formol al 10 %** (histología) y en solución fisiológica (cultivo). Alternativa: toracoscopia.' },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Conducta según el resultado', items: ['**Trasudado** → tratar la enfermedad sistémica (IC, nefrótico, cirrosis).', '**Exudado** → buscar la causa pleural; **empiema** (pus, Gram +, pH < 7, glucosa < 60) → **tubo de drenaje** + antibióticos; maligno recidivante → **pleurodesis**.'] },
      ],
      oral: '«La toracocentesis es la punción del espacio pleural con fines diagnósticos o terapéuticos. Con el paciente sentado e inclinado hacia adelante, se punza en la línea axilar posterior, en el séptimo u octavo espacio intercostal, la zona más declive, entrando por el borde superior de la costilla inferior para no lesionar el paquete vasculonervioso. El líquido se envía a estudio fisicoquímico, microbiológico y citológico, con una muestra de sangre simultánea. Con los criterios de Light se clasifica en exudado si cumple al menos uno: cociente de proteínas mayor de 0,5, cociente de LDH mayor de 0,6 o LDH pleural mayor de dos tercios del límite normal; si no cumple ninguno es trasudado…»',
      practica: {
        choice: [
          { q: 'Sitio de la toracocentesis:', opciones: ['2.º EIC línea medioclavicular', '7.º–8.º EIC línea axilar posterior, borde superior de la costilla', '5.º EIC borde inferior de la costilla', 'Subxifoideo'], ok: 1, por: 'Zona declive, por encima del diafragma; el paquete vasculonervioso va por el borde inferior.' },
          { q: 'Criterio de Light de exudado:', opciones: ['Proteínas P/S > 0,5', 'LDH P/S < 0,6', 'Glucosa > 60', 'pH > 7,40'], ok: 0, por: 'Proteínas P/S > 0,5, LDH P/S > 0,6 o LDH > 2/3 del normal: con uno alcanza.' },
          { q: 'Hematocrito del líquido > 50 % del sanguíneo:', opciones: ['Quilotórax', 'Hemotórax', 'Empiema', 'Trasudado'], ok: 1, por: 'Hemotórax (generalmente traumático).' },
          { q: 'Triglicéridos > 115 mg/dL en el líquido:', opciones: ['Seudoquilotórax', 'Quilotórax', 'TBC', 'Pancreatitis'], ok: 1, por: 'Linfa del conducto torácico; el seudoquilotórax tiene colesterol > 1 g/dL.' },
          { q: 'Evacuación excesiva (> 1,5–2 L) puede dar:', opciones: ['Edema pulmonar ex vacuo', 'Asma', 'Neumonía', 'Embolia grasa'], ok: 0, por: 'Por reexpansión brusca del pulmón (Argente).' },
          { q: 'Indicación de tubo de drenaje en derrame paraneumónico:', opciones: ['pH 7,45', 'pH < 7 o pus', 'Proteínas 2 g/dL', 'LDH 150'], ok: 1, por: 'Empiema: pus, Gram +, pH < 7, glucosa < 60.' },
        ],
        desarrollo: [
          { q: 'Describí la técnica de la toracocentesis y justificá el sitio.', a: 'Jockey, LAP 7.º–8.º EIC, borde superior de la costilla inferior, antisepsia, anestesia, atropina previa; zona declive y paquete vasculonervioso por el borde inferior.' },
          { q: '¿Qué estudios se piden del líquido pleural y qué orienta cada uno?', a: 'Fisicoquímico (proteínas, LDH, glucosa, pH, amilasa, lípidos), microbiológico (Gram, cultivos, ADA), citológico; ver cuadro.' },
          { q: 'Criterios de Light: enunciá e interpretá.', a: 'Tres criterios; uno alcanza para exudado; sensibilidad 98 %, especificidad 77 %.' },
          { q: '¿Qué diferencia hay entre quilotórax y seudoquilotórax?', a: 'Quilo: TG > 115, Sudán +, quilomicrones, lesión del conducto torácico. Seudoquilo: colesterol > 1 g/dL, Sudán −, derrame crónico (TBC, AR).' },
        ],
        finales: [
          { docente: ORTEGA, q: '¿Qué es la «posición de jockey»? (en la lista de preguntas figura como «posición de hockey»)', a: 'Es la posición para la **toracocentesis**: paciente **sentado**, con el tronco **inclinado hacia adelante** y los **brazos apoyados** sobre una mesa o el respaldo de una silla, como un jinete; separa las escápulas, abre los espacios intercostales posteriores y deja el líquido en la zona declive (apunte de Ortega p. 121).' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 37-8 (p. 631) y cap. 38-2 (pp. 639–642, criterios de Light) · Instituto Merlín PDF 10 · Apunte de Marcelo (toracocentesis, 3 tubos, Light) · Apunte de Ortega pp. 121–122.',
    },
    {
      tema: 'neumotorax',
      grupo: 'Síndromes pleurales',
      titulo: 'Neumotórax',
      porque: [
        'El espacio pleural tiene **presión negativa** que mantiene el pulmón pegado a la pared. Si entra **aire**, la elasticidad del pulmón lo **colapsa** hacia el hilio.',
        'Aire entre el pulmón y la pared: la vibración no llega (**VV ↓/abolidas**), el tórax suena **hipersonoro** y el murmullo se apaga (**tríada de Galliard**).',
        'En el **hipertensivo** el defecto funciona como **válvula**: el aire entra en cada inspiración y no sale → la presión sube, **empuja el mediastino**, **cae el retorno venoso** → shock obstructivo.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Presencia de **aire entre las hojas pleurales**, que transforma la cavidad virtual en **real**; el aire entra por una **solución de continuidad** de la pleura (desde el pulmón o desde el exterior) y permite el **colapso parcial o total** del pulmón, con repercusión en la mecánica respiratoria y la hemodinamia.' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Clasificación etiológica (Argente cuadro 36-3-1)',
          head: ['Tipo', 'Características y causas'],
          filas: [
            ['**Espontáneo primario**', 'Sin enfermedad pulmonar. **Hombre joven (20–40 años), longilíneo, asténico, fumador**. Ruptura de **bullas subpleurales apicales** (*blebs*; en la TC hasta 89 %). Relación con **Marfan**. **Recurrencia homolateral ~30 %** (entre los 6 meses y 2 años)'],
            ['**Espontáneo secundario**', 'Con enfermedad pulmonar: **EPOC** (bullas), asma (mal asmático), fibrosis quística, **TBC**, neumonía necrosante, *Pneumocystis* (VIH), fibrosis, neoplasias, **catamenial** (endometriosis). Mortalidad ~15 %'],
            ['**Traumático no iatrogénico**', 'Tórax **abierto** (herida penetrante, «herida soplante») o **cerrado** (fracturas costales)'],
            ['**Traumático iatrogénico**', '**Toracocentesis**, **vía venosa central** (subclavia), biopsia pleural o transbronquial, **ventilación mecánica** (barotrauma)'],
          ],
        },

        { t: 'sec', n: 3 },
        { t: 'procedimiento', titulo: 'Fisiopatología', pasos: ['Entra aire → se pierde la presión negativa → el pulmón se **retrae** por su elasticidad (colapso parcial o total, «muñón» hiliar).', '↓ **capacidad vital** y ↑ **gradiente alvéolo-arterial** → **hipoxemia** por alteración **V/Q** (alvéolos colapsados perfundidos), proporcional al tamaño.', '**A tensión**: válvula unidireccional (favorecida por tos o ventilación con PEEP) → ↑ presión intratorácica → **desplaza el mediastino**, comprime el pulmón sano y las venas cavas → **↓ retorno venoso → ↓ volumen minuto → hipotensión, shock** y paro si no se descomprime.', 'El aire puede pasar al **mediastino** (neumomediastino) o disecar el **TCS** (enfisema subcutáneo: **crepitación** a la palpación).'] },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Síntomas (dependen del tamaño y de la reserva del paciente; 5–10 % asintomáticos)', items: ['**Dolor pleurítico de comienzo brusco**, punzante, en la región **anterior o lateral/axilar**, aumenta con la tos y la inspiración, **irradiado al hombro** homolateral («puntada de costado»).', '**Disnea súbita**, proporcional al tamaño y al estado previo (grave en el EPOC con poca reserva).', 'Tos seca (poco frecuente).', '**A tensión**: dificultad respiratoria severa, **palidez, sudoración, hipotensión, taquicardia, ingurgitación yugular**, cianosis, deterioro del sensorio.'] },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico',
          head: ['Paso', 'Hallazgo'],
          filas: [
            ['Inspección', 'Signos de trauma; **taquipnea**, respiración superficial; **abovedamiento** y menor movilidad del hemitórax; paciente en **decúbito sobre el lado enfermo**; tiraje'],
            ['Palpación', '**Expansión ↓**, **VV ↓ o abolidas**; **crepitación** si hay enfisema subcutáneo; tráquea desviada al lado sano si es a tensión'],
            ['Percusión', '**Hipersonoridad o timpanismo**'],
            ['Auscultación', '**MV ↓ o abolido**; **soplo anfórico** («como golpear un cántaro», metálico) y **anforofonía** en el completo'],
          ],
        },
        { t: 'clave', titulo: 'Tríada de Galliard (pregunta del Dr. Ortega)', items: ['**Disminución (o abolición) de las vibraciones vocales** — palpación', '**Hipersonoridad** (o timpanismo) — percusión', '**Disminución (o abolición) del murmullo vesicular** — auscultación'] },
        { t: 'final', docente: ORTEGA, q: 'Tríada de Galliard.', a: 'Es la tríada del **neumotórax**: **vibraciones vocales disminuidas o abolidas**, **hipersonoridad** a la percusión y **murmullo vesicular disminuido o abolido**. Se explica porque el aire interpuesto entre el pulmón y la pared no transmite la vibración ni el murmullo y aumenta la resonancia. Si es completo se agrega el **soplo anfórico**.' },
        { t: 'final', docente: VEGA, q: 'Neumotórax a tensión.', a: 'Neumotórax en el que una **válvula unidireccional** deja entrar aire en cada inspiración sin dejarlo salir: sube la presión intratorácica, **desplaza el mediastino al lado opuesto**, cae el **retorno venoso** y el volumen minuto → **hipotensión, taquicardia, ingurgitación yugular, desviación traqueal**, disnea severa, sudoración y shock. Es una **emergencia**: el diagnóstico es **clínico** (no esperar la Rx) y se **descomprime con una aguja** (Abbocath) en el hemitórax y luego **tubo de drenaje pleural**.' },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación por tamaño (Argente, Ortega, Merlín)',
          head: ['Tamaño', 'Descripción', 'Examen'],
          filas: [
            ['**Pequeño** (≈ 15 %)', 'Capa de aire de **1–3 cm** que envuelve el **vértice**', 'Puede ser **normal**; solo dolor; se ve en Rx en **espiración forzada**'],
            ['**Mediano**', 'Envuelve todo el pulmón, **más grueso en el vértice** que en la base', 'Dolor + disnea; VV ↓, **hipersonoridad**, MV ↓'],
            ['**Completo** (≈ 70 % o más)', 'Pulmón reducido a un **muñón del tamaño de un puño** en el hilio', 'VV **abolidas**, hipersonoridad, **silencio**, **soplo anfórico**'],
          ],
        },
        { t: 'clave', titulo: 'Tríada de Gaillard (Ortega p. 115; Merlín, clase grabada)', items: ['**Vibraciones vocales disminuidas o abolidas**', '**Hipersonoridad** o timpanismo', '**Murmullo vesicular disminuido o abolido**'] },
        { t: 'ojo', text: 'En la clase grabada de neumotórax, Merlín explica la causa como un «aumento de la presión negativa». Es al revés: al entrar aire, la presión pleural **pierde su negatividad** (se iguala a la atmosférica o, a tensión, se vuelve **positiva**) y el pulmón se retrae por su propia elasticidad. Para medir el tamaño en la clase usa la **línea medioclavicular** (pequeño por fuera, mediano a su altura, completo por dentro); en el oral es más seguro dar la clasificación de arriba y los métodos de Light, Collins o Rhea.' },
        { t: 'paso', titulo: 'Simple vs complicado', text: '**Complicados**: **a tensión** (hipertensivo), **hemoneumotórax**, **hidroneumotórax** (nivel hidroaéreo; 20 % se asocia a derrame), **pioneumotórax**, **abierto** (comunicación con la atmósfera: herida soplante). Otras complicaciones: **edema por reexpansión**, **fístula broncopleural** (pérdida de aire > 5–7 días → cirugía), **enfisema subcutáneo**, neumomediastino.' },
        { t: 'paso', titulo: 'Medición en la Rx (Merlín)', items: ['**Light**: distancia del borde pulmonar a la pared: **< 2 cm pequeño**, **≥ 2 cm grande**.', '**Collins**: % ≈ 4,2 + 4,7 × (A + B + C).', '**Rhea**: promedio de 3 distancias interpleurales llevado a un nomograma.'] },

        { t: 'sec', n: 7 },
        {
          t: 'cuadro',
          titulo: 'Estudios',
          head: ['Estudio', 'Hallazgo'],
          filas: [
            ['**Rx de tórax de frente** (inspiración **y espiración**)', '**Línea fina de la pleura visceral** separada de la pared, **hiperclaridad sin trama vascular** por fuera de ella, muñón pulmonar; la **espiración** forzada muestra neumotórax pequeños que no se ven en inspiración'],
            ['Rx en el **a tensión** (si se llega a hacer)', '**Mediastino desplazado al lado opuesto**, **descenso del hemidiafragma** homolateral, **↑ espacios intercostales**'],
            ['TC', 'Diferencial con **grandes bullas**; buscar causa (no de rutina en el primer episodio primario)'],
            ['Gases', 'Hipoxemia proporcional al tamaño'],
          ],
        },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento', items: ['**A tensión**: **descompresión inmediata con aguja** (Abbocath) en el **2.º EIC línea medioclavicular** (o 4.º–5.º EIC axilar), luego **tubo de drenaje pleural** (Argente, Merlín).', '**Abierto**: **apósito oclusivo estéril** y tubo de drenaje (Merlín).', '**Pequeño**, primario y estable: **observación**, **O2** y control radiológico.', '**Mediano o grande**, sintomático o secundario: **aspiración** o **tubo de drenaje pleural** bajo agua.', 'Medidas generales: posición **Fowler**, O2, monitoreo de signos vitales; recidiva o fístula persistente → **cirugía** (resección de bullas, pleurodesis).'] },
      ],
      oral: '«El neumotórax es la presencia de aire entre las hojas pleurales, que transforma su cavidad virtual en real y permite el colapso parcial o total del pulmón. Puede ser espontáneo primario, típico del hombre joven, longilíneo y fumador por ruptura de bullas apicales; espontáneo secundario, a una EPOC, tuberculosis o neumonía; o traumático, abierto, cerrado o iatrogénico. Al perderse la presión negativa el pulmón se retrae por su elasticidad y aparece hipoxemia por alteración ventilación-perfusión. Da dolor pleurítico brusco irradiado al hombro y disnea súbita. Al examen encuentro la tríada de Galliard: vibraciones vocales disminuidas o abolidas, hipersonoridad y murmullo vesicular disminuido o abolido, con soplo anfórico si es completo…»',
      practica: {
        choice: [
          { q: 'Tríada de Galliard:', opciones: ['VV ↑, matidez, soplo tubario', 'VV ↓, hipersonoridad, MV ↓', 'Disnea, tos, sibilancias', 'Fiebre, tos, dolor'], ok: 1, por: 'Es la tríada del neumotórax.' },
          { q: 'En el neumotórax a tensión el mediastino se desplaza:', opciones: ['Hacia el lado afectado', 'Hacia el lado opuesto', 'No se desplaza', 'Hacia arriba'], ok: 1, por: 'La presión empuja; en la atelectasia tracciona hacia el lado enfermo.' },
          { q: 'Conducta inicial ante sospecha clínica de neumotórax a tensión con hipotensión:', opciones: ['Pedir Rx y esperar', 'Descompresión inmediata con aguja', 'Espirometría', 'Toracocentesis en el 8.º EIC para líquido'], ok: 1, por: 'Diagnóstico clínico; no se espera la Rx.' },
          { q: 'Paciente típico del neumotórax espontáneo primario:', opciones: ['Mujer obesa de 70 años', 'Hombre joven, longilíneo, fumador', 'Niño con asma', 'Anciano con IC'], ok: 1, por: 'Ruptura de bullas subpleurales apicales.' },
          { q: 'Para ver un neumotórax pequeño, la Rx conviene hacerla en:', opciones: ['Inspiración máxima', 'Espiración forzada', 'Decúbito dorsal', 'Lordótica'], ok: 1, por: 'La espiración aumenta la presión pleural y exagera el colapso.' },
        ],
        desarrollo: [
          { q: 'Clasificá el neumotórax por etiología y por tamaño.', a: 'Espontáneo primario/secundario, traumático (abierto, cerrado, iatrogénico); pequeño, mediano, completo; simple o complicado.' },
          { q: 'Explicá la fisiopatología del neumotórax a tensión y su clínica.', a: 'Válvula unidireccional → ↑ presión → desplaza mediastino → ↓ retorno venoso → hipotensión, taquicardia, ingurgitación yugular, shock obstructivo.' },
          { q: '¿Cómo diferenciás neumotórax de derrame en el examen?', a: 'Ambos: VV y MV ↓/abolidos. Percusión: hipersonora vs mate; derrame: egofonía y soplo pleurítico en el borde; neumotórax: soplo anfórico.' },
          { q: '¿Qué muestra la Rx de un neumotórax?', a: 'Línea pleural visceral, hiperclaridad sin trama, muñón; a tensión: mediastino desplazado, diafragma descendido, EIC ensanchados.' },
        ],
      },
      fuentes: 'Argente-Álvarez cap. 36-3 (pp. 583–586; cuadro 36-3-1) · Instituto Merlín PDF 11 «Neumotórax» y clase grabada · Apunte de Marcelo (neumotórax, a tensión) · Apunte de Ortega pp. 115–117.',
    },

    // ═══════════════════════ INSUFICIENCIA RESPIRATORIA ═══════════════════════
    {
      tema: 'insuf-resp',
      grupo: 'Insuficiencia respiratoria',
      titulo: 'Insuficiencia respiratoria',
      porque: [
        'El pulmón tiene dos tareas: **meter O2** (oxigenación) y **sacar CO2** (ventilación). Si falla la oxigenación hay **hipoxemia** (tipo I); si falla la «bomba» ventilatoria, se acumula **CO2** (tipo II, hipercápnica).',
        'Cinco mecanismos de hipoxemia: **↓ PO2 inspirada**, **hipoventilación**, **difusión**, **shunt** y **alteración V/Q** (la más frecuente). El **gradiente A-a** y la **respuesta al O2** los separan.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Síndrome en el que el sistema respiratorio **no puede mantener el intercambio gaseoso** que el organismo necesita: **PaO2 < 60 mmHg** con o sin **PaCO2 > 45 mmHg**, respirando **aire ambiente** y a **nivel del mar**, en ausencia de cortocircuito intracardíaco derecha-izquierda o de compensación de una alcalosis metabólica (Ortega).' },
        { t: 'valores', filas: [['PaO2 normal', '80–100 mmHg (Ortega acepta 60–80 sin consecuencias); **hipoxemia < 60** (≈ SatO2 90 %)'], ['PaCO2 normal', '**35–45 mmHg**; **hipercapnia > 45**, hipocapnia < 35'], ['Gradiente A-a', '**< 10 mmHg** en el joven (hasta ~30 en el anciano). PAO2 = FiO2 × (PB − 47) − PaCO2/0,8 ≈ 100 mmHg a nivel del mar']] },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Etiología por nivel (Ortega)',
          head: ['Nivel', 'Causas'],
          filas: [
            ['**SNC** (centro respiratorio)', 'Lesión cerebral, **sobredosis de fármacos** (sedantes, opioides), poliomielitis bulbar, hipoventilación primaria'],
            ['Médula y nervio', '**Guillain-Barré**, lesión medular alta'],
            ['Neuromuscular', '**Miastenia gravis**, botulismo, tétanos, distrofias'],
            ['Pared torácica y pleura', '**Obesidad**, **cifoescoliosis**, tórax inestable, derrame/neumotórax'],
            ['Vía aérea superior', 'Obstrucción alta, epiglotitis, laringotraqueítis, apnea del sueño, cuerdas vocales'],
            ['Vía aérea inferior y parénquima', '**Asma, EPOC**, bronquiolitis, **neumonía**, intersticiales, atelectasia, **distrés respiratorio**'],
            ['Cardiovascular', '**Edema pulmonar** (IC), **TEP**'],
          ],
        },

        { t: 'sec', n: 3 },
        {
          t: 'cuadro',
          titulo: 'Mecanismos de hipoxemia (Ortega)',
          head: ['Mecanismo', 'PaCO2', 'Gradiente A-a', '¿Mejora con O2?', 'Ejemplo'],
          filas: [
            ['**↓ PO2 inspirada**', '↓', 'Normal', 'Sí', 'Altura, minas, incendio'],
            ['**Hipoventilación alveolar**', '**↑**', '**Normal**', 'Sí', 'Sedantes, neuromusculares, cifoescoliosis («falla de la bomba»)'],
            ['**Trastorno de la difusión**', '↓', '↑', 'Sí', 'Fibrosis, enfisema; aparece en el **ejercicio**'],
            ['**Shunt** (V/Q = 0)', '↓ o normal', '↑', '**NO**', 'Neumonía, edema, atelectasia, CIA/CIV'],
            ['**Alteración V/Q** (la más frecuente)', '↓ o normal', '↑', 'Sí', 'EPOC, asma, TEP, intersticiales'],
          ],
        },
        { t: 'ojo', text: 'Por qué el **shunt no mejora con O2**: la sangre pasa por alvéolos **sin ventilación** y nunca se expone al oxígeno agregado. Las unidades con V/Q baja sí mejoran. La **vasoconstricción hipóxica** compensa desviando sangre a zonas bien ventiladas.' },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Clínica', items: ['**Hipoxemia**: **disnea**, taquipnea, **cianosis central** (aparece con PaO2 ~40–50 mmHg), taquicardia, arritmias, **agitación, confusión**; en la crónica, **poliglobulia** y acropaquia.', '**Hipercapnia** aguda: **cefalea**, sudoración, **desorientación**, **asterixis** (temblor aleteante), somnolencia, **vasodilatación**, hasta el **coma** (narcosis por CO2).', 'Signos de **fatiga muscular**: tiraje, uso de accesorios, **respiración paradójica** abdominal, bradipnea final.'] },

        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Examen físico', text: 'El de la **causa** (obstructivo, condensación, derrame, neumotórax, IC) más los signos de **dificultad respiratoria** (aleteo, tiraje, accesorios, taquipnea > 30, respiración paradójica), **cianosis central**, alteración de la conciencia y, en la crónica, poliglobulia, dedos en palillo de tambor y signos de **cor pulmonale** (ingurgitación yugular, edemas, hepatomegalia).' },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Criterio', 'Tipos'],
          filas: [
            ['**Gases**', '**Tipo I — hipoxémica, parcial u oxigenatoria**: PaO2 < 60 con PaCO2 normal o baja (neumonía, edema, distrés, TEP). **Tipo II — hipercápnica, global o ventilatoria**: PaO2 < 60 con **PaCO2 > 45** (EPOC, sedantes, neuromusculares, pared); con parénquima **sano o enfermo**'],
            ['**Tiempo**', '**Aguda** (minutos a días, sin compensación: acidosis) · **crónica** (lenta; el **riñón retiene bicarbonato** y compensa el pH) · **crónica agudizada** (descompensación de una crónica, p. ej. EPOC con infección)'],
            ['**Gradiente A-a**', '**Normal** → causa **extrapulmonar** (hipoventilación, ↓ PO2 inspirada) · **Elevado** → **patología pulmonar**'],
          ],
        },
        { t: 'final', docente: VEGA, q: 'Insuficiencia ventilatoria.', a: 'Es la insuficiencia respiratoria **tipo II o hipercápnica**: falla la **«bomba» ventilatoria** (centro respiratorio, médula, nervios, músculos, pared torácica o vía aérea) y no se elimina el CO2 → **PaCO2 > 45** con hipoxemia y **gradiente A-a normal** si el pulmón es sano (hipoventilación pura), que **mejora con O2**. Causas: sedantes, Guillain-Barré, miastenia, cifoescoliosis, obesidad, EPOC. Diferenciala de la **insuficiencia oxigenatoria** (tipo I), con PaCO2 normal o baja y gradiente aumentado. En la espirometría los defectos ventilatorios son el **obstructivo** (Tiffeneau ↓) y el **restrictivo** (CVF ↓ con Tiffeneau normal).' },

        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Diagnóstico', items: ['**Gasometría arterial**: **imprescindible** para confirmar, medir la gravedad, ver si hay hipercapnia y el estado ácido-base (pH, HCO3). Muestra de **arteria radial** previa **prueba de Allen** (circulación colateral cubital), jeringa heparinizada, sin burbujas, sellada y analizada de inmediato o en hielo.', '**Oximetría de pulso**: no invasiva, monitoreo continuo (SatO2 90 % ≈ PaO2 60). Se altera con anemia, hipotensión, mala perfusión, dishemoglobinemias, **uñas pintadas**, azul de metileno.', '**Rx de tórax** y estudios según la causa (TC, angio-TC si se sospecha TEP, ECG, espirometría en la crónica).'] },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento (Ortega)', items: ['**Tratar la causa** (broncodilatadores, corticoides, antibióticos, diuréticos, anticoagulación).', '**Medidas generales**: **permeabilidad de la vía aérea** (retirar prótesis o cuerpos extraños, aspirar; intubar si hace falta), monitoreo de signos vitales y SatO2, vía venosa, hidratación y nutrición, tratar fiebre y agitación, corregir **anemia** e hipotensión, protección gástrica, profilaxis tromboembólica.', '**Oxigenoterapia** con **máscara de Venturi** (FiO2 conocida); gases **antes** de empezar. En el **hipercápnico crónico** (EPOC) buscar **SatO2 ~90 % / PaO2 > 60** sin excederse (riesgo de ↑ CO2).', '**Ventilación no invasiva** en EPOC agudizado con **acidosis e hipercapnia** y FR > 24 (reduce intubación y mortalidad); **ARM** si fracasa.'] },
      ],
      oral: '«La insuficiencia respiratoria es el síndrome en el que el sistema respiratorio no puede mantener un intercambio gaseoso adecuado: PaO2 menor de 60 mmHg, con o sin PaCO2 mayor de 45, respirando aire ambiente a nivel del mar. Puede deberse a causas del sistema nervioso central como los sedantes, neuromusculares como el Guillain-Barré o la miastenia, de la pared como la cifoescoliosis, o pulmonares como la EPOC, el asma, la neumonía o el edema. Los mecanismos de hipoxemia son la disminución de la presión inspirada de oxígeno, la hipoventilación, el trastorno de la difusión, el shunt y la alteración ventilación-perfusión, que es la más frecuente; el shunt es el único que no mejora con oxígeno. Se clasifica en tipo I o hipoxémica y tipo II o hipercápnica…»',
      practica: {
        choice: [
          { q: 'Definición gasométrica de insuficiencia respiratoria:', opciones: ['PaO2 < 80', 'PaO2 < 60 ± PaCO2 > 45 a aire ambiente y nivel del mar', 'SatO2 < 95 %', 'PaCO2 < 35'], ok: 1, por: 'Ortega: PaO2 < 60 con o sin PaCO2 > 45.' },
          { q: 'Mecanismo de hipoxemia que NO mejora con O2:', opciones: ['Hipoventilación', 'Shunt', 'Alteración V/Q', 'Difusión'], ok: 1, por: 'La sangre del shunt no pasa por alvéolos ventilados.' },
          { q: 'Hipoventilación alveolar pura: gradiente A-a…', opciones: ['Aumentado', 'Normal', 'Negativo', 'No se puede calcular'], ok: 1, por: 'El pulmón es sano: falla la bomba (PaCO2 ↑, gradiente normal).' },
          { q: 'Mecanismo de hipoxemia más frecuente:', opciones: ['Shunt', 'Alteración V/Q', 'Altura', 'Difusión'], ok: 1, por: 'EPOC, asma, TEP, intersticiales.' },
          { q: 'Antes de punzar la arteria radial para gases se hace:', opciones: ['Maniobra de Valsalva', 'Prueba de Allen', 'Prueba de Rivero-Carvallo', 'Maniobra de Lasègue'], ok: 1, por: 'Para asegurar la circulación colateral cubital.' },
        ],
        desarrollo: [
          { q: 'Definí y clasificá la insuficiencia respiratoria.', a: 'PaO2 < 60 ± PaCO2 > 45. Tipo I/II; aguda, crónica, crónica agudizada; gradiente A-a normal o elevado.' },
          { q: 'Explicá los cinco mecanismos de hipoxemia y cómo se diferencian.', a: 'Ver cuadro: PaCO2, gradiente A-a, respuesta al O2.' },
          { q: '¿Qué es la insuficiencia ventilatoria y qué la causa?', a: 'Tipo II por falla de la bomba: SNC, neuromuscular, pared, EPOC.' },
          { q: 'Clínica de la hipoxemia y de la hipercapnia.', a: 'Hipoxemia: disnea, cianosis central, taquicardia, confusión. Hipercapnia: cefalea, asterixis, somnolencia, coma.' },
        ],
      },
      fuentes: 'Apunte de Ortega pp. 95–100 (gases arteriales e insuficiencia respiratoria) · Argente-Álvarez cap. 37-2 (oximetría) y 37-3 (patrones espirométricos).',
    },
  ],
  noOlvidar: [
    { q: 'Tríada (tétrada) del asma', a: 'Disnea, tos, sibilancias (+ opresión torácica).' },
    { q: 'Prueba broncodilatadora positiva', a: 'VEF1 ↑ ≥ 12 % y ≥ 200 mL a los 15–20 min del salbutamol → asma. Ortega: 15 % (criterio viejo).' },
    { q: 'Tiffeneau', a: 'VEF1/CVF; normal 0,70–0,80; < 0,70 = obstrucción.' },
    { q: 'Gravedad del asma crónica', a: 'Intermitente ≥ 80 %/< 20 % · leve ≥ 80 %/20–30 % · moderada 60–80 %/> 30 % · grave ≤ 60 %/> 30 % (VEF1/variabilidad PEF).' },
    { q: 'Crisis asmática grave (Argente)', a: 'No puede hablar, FC > 120, FR > 30, pulso paradójico > 20, PEF < 100 L/min, accesorios; tórax silencioso = riesgo vital.' },
    { q: 'Asma: esputo', a: 'Charcot-Leyden, Curschmann, Creola; eosinofilia; IgE > 100.' },
    { q: 'Bronquitis crónica / enfisema', a: 'Tos y expectoración 3 meses/año, 2 años (clínica) / agrandamiento distal al bronquíolo terminal con destrucción (anatomía).' },
    { q: 'Litten y Hoover', a: 'Litten: retracción inspiratoria de los últimos EIC. Hoover: últimas costillas hacia adentro en la inspiración.' },
    { q: 'GOLD', a: '1 ≥ 80 · 2: 50–79 · 3: 30–49 · 4 < 30 % (VEF1), con VEF1/CVF < 0,70 post-BD.' },
    { q: 'Condensación vs atelectasia', a: 'Bronquio abierto (VV ↑, soplo tubario, broncograma) vs tapado (VV abolidas, silencio, retracción, mediastino hacia el lado).' },
    { q: 'CURB-65', a: 'Confusión, urea > 7, FR ≥ 30, TAS < 90/TAD ≤ 60, ≥ 65 años. 0–1 ambulatorio · 2 sala · ≥ 3 internación (4–5 UTI).' },
    { q: 'Fine (PSI)', a: '5 clases por mortalidad: I–III ambulatorio, IV–V internación.' },
    { q: 'Crepitantes vs subcrepitantes', a: 'Finos, fin de inspiración, no cambian con la tos vs gruesos, ambos tiempos, cambian con la tos.' },
    { q: 'Starling pleural', a: 'Parietal filtra 9 (35 − 26); visceral reabsorbe 10 (26 − 16) cm H2O.' },
    { q: 'Derrame: signos', a: 'VV abolidas (↑ en el borde), matidez de Damoiseau, desnivel, columna mate, Traube ocupado (izq.), MV abolido, soplo pleurítico y egofonía en el borde.' },
    { q: 'Toracocentesis', a: 'Jockey; LAP 7.º–8.º EIC; borde superior de la costilla; 3 tubos (fisicoquímico, microbiológico, citológico) + sangre; no > 1–1,5 L por vez.' },
    { q: 'Criterios de Light', a: 'Proteínas P/S > 0,5 · LDH P/S > 0,6 · LDH > 2/3 del normal (> 200): exudado con uno.' },
    { q: 'Empiema · hemotórax · quilotórax', a: 'pH < 7 / glucosa < 60 / leucocitos > 25.000 · Hto > 50 % · TG > 115.' },
    { q: 'Tríada de Galliard', a: 'Neumotórax: VV ↓, hipersonoridad, MV ↓.' },
    { q: 'Neumotórax a tensión', a: 'Mediastino al lado opuesto, hipotensión, taquicardia, yugulares ingurgitadas → aguja ya, después tubo.' },
    { q: 'Insuficiencia respiratoria', a: 'PaO2 < 60 ± PaCO2 > 45. Tipo I hipoxémica / tipo II hipercápnica (ventilatoria). Shunt: no mejora con O2.' },
  ],
};

import type { ApunteUnidad } from './tipos';

/*
 * Hipertensión arterial e insuficiencia cardíaca — apunte para el FINAL (reescrito el 02/12/2026 con el orden de 9 pasos).
 * Fuentes: apunte de Ortega (técnica de la TA p. 169–170; HTA pp. 176–181; IC pp. 188–195), Argente-Álvarez cap. 30-2
 * (cuadro 30-2-7, Framingham, p. 388), Instituto Merlín PDF 4 «Insuficiencia cardíaca» (prof. Rennan Rodrigues) y PDF 5 «HTA»,
 * apunte de Marcelo (diapositivas «HTA»; fotos de IC pp. 31–36). Preguntas reales: info-nueva/Preguntas-profes.txt.
 */

const ROCHA = 'Dra. Rocha';
const VEGA = 'Dr. De la Vega';

export const apunte: ApunteUnidad = {
  unidad: 'hta-ic',
  temas: [
    {
      tema: 'hta',
      grupo: 'Hipertensión arterial',
      titulo: 'Hipertensión arterial',
      porque: [
        'Presión arterial = **gasto cardíaco × resistencia periférica**. Si alguno sube de forma sostenida (más volumen por sodio, vasoconstricción por simpático o angiotensina II, rigidez arterial), sube la presión.',
        'La presión alta **golpea la pared** de las arterias y **sobrecarga al ventrículo**: con los años daña los **órganos blancos** (corazón, cerebro, riñón, retina, arterias). Al principio no duele: la **«asesina silenciosa»**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Aumento **crónico o sostenido** de la presión arterial **sistólica ≥ 140 mmHg** y/o **diastólica ≥ 90 mmHg**, confirmado en **mediciones repetidas** (Ortega). Ortega distingue la HTA como **signo** (la cifra elevada) de la **enfermedad hipertensiva**: el síndrome de signos y síntomas derivados, con repercusión sobre los **órganos blancos**.' },
        { t: 'paso', titulo: 'Epidemiología (Ortega, Merlín)', text: 'Afecta a ~1 de cada 3 adultos; en la Argentina, 34,5 % de los mayores de 18 años; 50–66 % de los mayores de 65. Es el principal factor de riesgo de **ACV**, enfermedad coronaria e **IC**, y la **2.ª causa de insuficiencia renal crónica** con diálisis (después de la diabetes).' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Primaria y secundaria',
          head: ['', 'Qué es', 'Causas / factores'],
          filas: [
            ['**Primaria** (esencial, idiopática)', '**95 %**; sin causa identificable; multifactorial y poligénica (≥ 60 % con antecedentes familiares); suele aparecer entre los 30 y 50 años', '**Sal** alta, dieta pobre en K, Ca, Mg; **obesidad** (resistencia a la insulina), **sedentarismo**, **alcohol**, café, tabaco, **estrés**, bajo nivel socioeconómico'],
            ['**Secundaria**', '**5 %**; causa conocida', '**Renal** parenquimatosa (la más frecuente: glomerulonefritis, poliquistosis, nefropatía diabética) y **renovascular** · **endocrina**: Cushing, **hiperaldosteronismo** (hipopotasemia + alcalosis), **feocromocitoma** (crisis con palpitaciones, sudoración y cefalea), tiroides, acromegalia · **coartación de aorta** · **fármacos**: **ACO** (la causa secundaria más frecuente en mujeres en edad fértil), AINE, corticoides, cocaína · **apnea del sueño** · neurogénica (HTE) · embarazo'],
          ],
        },
        { t: 'paso', titulo: 'Sospechar HTA secundaria', items: ['Comienzo **< 30–35 o > 55–60 años**, comienzo brusco, **HTA resistente** o maligna.', '**Hipopotasemia** (hiperaldosteronismo) · **soplo abdominal** (renovascular) · **crisis adrenérgicas** (feocromocitoma) · **pulsos femorales débiles**, TA baja en piernas y soplo interescapular (**coartación**; Rx: muescas costales de Roessler) · estrías, facies de luna (Cushing).'] },

        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología (Ortega + Marcelo)', items: ['**PA = volumen minuto × resistencia vascular periférica**; en el anciano además importa la **rigidez aórtica** (HTA sistólica aislada).', '**SRAA**: la renina (aparato yuxtaglomerular; se libera por poco Na, hipoperfusión renal o simpático) → angiotensina I → **angiotensina II** (vasoconstricción) → **aldosterona** (retiene Na y agua).', '**Simpático**: vasoconstricción y ↑ gasto (estrés, ejercicio).', '**Endotelio**: menos óxido nítrico y más **endotelina-1** (vasoconstrictora). Otros: resistencia a la insulina, riñón que no elimina sodio, bradicinina y péptidos natriuréticos (vasodilatadores).', '**Daño**: la pared arterial se engrosa (arterioloesclerosis) y el VI se **hipertrofia** para vencer la poscarga → luego isquemia, IC, ACV, nefroesclerosis.'] },

        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Presentación clínica', items: ['**Asintomática** casi siempre: diagnóstico casual al medirla («asesina silenciosa»).', 'Síntoma más frecuente: **cefalea** frontal u **occipital** (50 %), en general con diastólicas > 110.', 'Clase de Merlín: cuando da síntomas, la tríada que se repite es **cefalea, epistaxis y gingivorragia**; además **presión ocular**, **nicturia**, somnolencia, debilidad y fatiga. En la **crisis**: palpitaciones, sudoración, pérdida de conciencia y **angor**.', 'Otras veces debuta con el **daño de órgano blanco** (cuadro) o con síntomas de la causa secundaria.'] },
        {
          t: 'cuadro',
          titulo: 'Órganos blancos (Ortega + Merlín)',
          head: ['Órgano', 'Daño', 'Cómo lo busco'],
          filas: [
            ['**Corazón**', '**Hipertrofia del VI**, cardiopatía isquémica (angina, IAM), **insuficiencia cardíaca**, arritmias (FA), muerte súbita', 'Choque de punta sostenido, **R4**, R2 aórtico intenso; ECG, ecocardiograma'],
            ['**Cerebro**', '**ACV** isquémico o hemorrágico, AIT, deterioro cognitivo, encefalopatía hipertensiva', 'Examen neurológico'],
            ['**Riñón**', '**Nefroesclerosis** (nicturia, poliuria), proteinuria, **IRC**', 'Creatinina, filtrado, microalbuminuria'],
            ['**Retina**', '**Retinopatía hipertensiva** (hemorragias, exudados, edema de papila)', '**Fondo de ojo**'],
            ['**Arterias**', 'Aterosclerosis acelerada, **aneurisma de aorta**, **disección**, arteriopatía periférica (claudicación)', 'Pulsos periféricos, soplos'],
          ],
        },
        { t: 'final', docente: ROCHA, q: '¿Cuál es la presentación clínica de una persona con HTA? ¿En qué órganos blancos hace daño?', a: 'Habitualmente es **asintomática** y se descubre en un control; el síntoma más frecuente es la **cefalea occipital** con cifras muy altas. Muchas veces se presenta por el daño de los **órganos blancos**: **corazón** (hipertrofia del VI, angina o infarto, insuficiencia cardíaca), **cerebro** (ACV, AIT), **riñón** (nefroesclerosis, IRC), **retina** (retinopatía hipertensiva) y **arterias** (aneurismas, disección, arteriopatía periférica).' },

        { t: 'sec', n: 5 },
        {
          t: 'procedimiento',
          titulo: 'Cómo se toma la presión arterial (Ortega p. 169–170, Marcelo, Argente) — pregunta de la Dra. Rocha',
          pasos: [
            '**Paciente**: en reposo **5 min** (sin café, tabaco ni ejercicio los 30 min previos), **sentado**, espalda apoyada, piernas sin cruzar, **brazo descubierto, apoyado a la altura del corazón**. Registrar la posición; en la primera consulta medir en **ambos brazos** (se usa el más alto) y, en ancianos, diabéticos o con mareos, también **de pie** (hipotensión ortostática).',
            '**Manguito** del tamaño adecuado (la cámara cubre ~80 % del brazo; adulto 12 × 23 cm, obeso 15 × 35 cm), **desinflado**, con el borde inferior **2–4 cm por encima del pliegue del codo**, centrado sobre la arteria humeral.',
            '**Método palpatorio** primero: se insufla palpando el **pulso radial** hasta que desaparece; ese valor estima la sistólica. Se insufla luego **20–30 mmHg por encima**.',
            '**Método auscultatorio**: estetoscopio sobre la **arteria humeral** en el pliegue del codo (**no debajo del manguito**) y se desinfla a **2–3 mmHg por segundo**.',
            '**Ruidos de Korotkoff**: **fase I** (primer ruido nítido) = **PA sistólica**; fases II–III (soplante, seco); fase IV (se apaga); **fase V** (desaparición) = **PA diastólica**.',
            'Hacer **2 mediciones separadas 1–2 min** y promediar; confirmar el diagnóstico en **otras consultas** (o con MAPA / AMPA).',
          ],
          interpreta: [
            '**Agujero (pozo) auscultatorio**: los ruidos desaparecen y reaparecen entre las fases II y III; si no se hace primero el método palpatorio se **subestima la sistólica** (Ortega: HTA, estenosis aórtica grave).',
            'Errores: manguito chico (sobrestima), estetoscopio bajo el manguito, desinflar muy rápido o muy lento, brazo por debajo del corazón.',
          ],
        },
        { t: 'maniobras', ids: ['tension-arterial', 'maniobra-osler', 'hipotension-ortostatica'] },
        { t: 'paso', titulo: 'Examen físico del hipertenso', items: ['**IMC**, cintura; signos de Cushing, tiroides (exoftalmia, bocio).', '**Pulsos** periféricos (todos, comparando; femorales vs radiales: coartación), **soplos** carotídeos, abdominales (renovascular), femorales.', 'Corazón: **choque de punta** desplazado y sostenido (HVI), **R2 aórtico intenso**, **R4**; soplo eyectivo en ancianos.', '**Fondo de ojo** y examen neurológico.'] },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Las tres clasificaciones por cifras — pregunta de la Dra. Rocha',
          head: ['JNC 7 (EE. UU.; la del apunte de Ortega)', 'AHA / ACC 2017 (EE. UU.)', 'SAC – Consenso Argentino 2018 (= OMS / Europea ESC-ESH)'],
          filas: [
            ['Normal **< 120 / < 80**', 'Normal **< 120 / < 80**', 'Óptima **< 120 / < 80**'],
            ['**Prehipertensión** 120–139 / 80–89', '**Elevada** 120–129 / < 80', 'Normal **120–129 / 80–84**'],
            ['—', '**HTA estadio 1**: **130–139 / 80–89**', 'Limítrofe (normal alta) **130–139 / 85–89**'],
            ['**Estadio I** 140–159 / 90–99', '**HTA estadio 2**: **≥ 140 / ≥ 90**', '**HTA nivel 1**: 140–159 / 90–99'],
            ['**Estadio II** ≥ 160 / ≥ 100', '(crisis: > 180 y/o > 120)', '**HTA nivel 2**: 160–179 / 100–109 · **nivel 3**: **≥ 180 / ≥ 110** · **sistólica aislada**: ≥ 140 / < 90'],
          ],
        },
        { t: 'ojo', text: 'En la lista de preguntas de Rocha figura «New York, American Heart Association y SAC». **No existe una clasificación de HTA «de New York»** (la NYHA es la clase funcional de la **insuficiencia cardíaca**); lo más probable es que se refiera a la del **JNC** (Joint National Committee, EE. UU.), que es la que trae el apunte de Ortega. Si te la pregunta así, aclaralo. Las cifras AHA/ACC y SAC no están en las fuentes de la cátedra: son las de esas guías. La tabla de Merlín (PDF 5) usa la escala europea (normal < 130/85, normal alta 130–139/85–89, grados 1–3).' },
        {
          t: 'cuadro',
          titulo: 'Otras formas (Ortega, Marcelo)',
          head: ['Forma', 'Definición'],
          filas: [
            ['**HTA de bata blanca**', 'TA **elevada en el consultorio** y **normal fuera** (MAPA/AMPA). Activación simpática por el estrés de la consulta; explica ~25 % de las «HTA refractarias». Se confirma con **MAPA**'],
            ['**HTA enmascarada** (ambulatoria)', 'Lo **contrario**: **normal en el consultorio** y **elevada fuera** (en la casa, el trabajo). Mayor riesgo porque no se detecta'],
            ['**HTA resistente** (refractaria)', '> 140/90 pese a **3 fármacos a dosis máximas, uno de ellos diurético**'],
            ['**HTA maligna** (acelerada)', 'Cifras muy altas, rápidamente progresiva, con lesiones orgánicas graves (retinopatía grado IV, edema de papila); mortal a corto plazo'],
            ['**HTA benigna**', 'Evolución lenta en años; 95 % de los casos'],
          ],
        },
        { t: 'final', docente: ROCHA, q: 'HTA de bata blanca y enmascarada.', a: '**Bata blanca**: la presión está **alta en el consultorio** y **normal fuera de él** (por la activación simpática que produce la consulta); se confirma con **MAPA** o AMPA y explica ~25 % de las falsas HTA refractarias. **Enmascarada** o ambulatoria: lo **inverso**, **normal en el consultorio** y **alta en la vida diaria**; es más peligrosa porque pasa inadvertida.' },
        {
          t: 'cuadro',
          titulo: 'Crisis hipertensiva: urgencia vs emergencia — pregunta de la Dra. Rocha',
          head: ['', 'Urgencia hipertensiva', 'Emergencia hipertensiva'],
          filas: [
            ['Cifras', 'Elevación marcada (**≥ 180 / ≥ 110–120**)', 'Elevación marcada'],
            ['Órgano blanco', '**Sin daño agudo**', '**Con daño agudo grave** que amenaza la vida: **ACV**, **encefalopatía**, **edema agudo de pulmón**, **síndrome coronario agudo**, **disección aórtica**, eclampsia, insuficiencia renal aguda'],
            ['Descenso', '**Gradual en 24–48 h**, con fármacos **orales**', '**Inmediato (< 1 h)**, IV, en terapia; **no más del 20–25 %** en la primera hora (riesgo de isquemia cerebral, miocárdica o renal)'],
          ],
        },
        { t: 'ojo', text: 'En la clase de Merlín los tiempos se dicen así: **urgencia**, sin daño de órgano blanco, manejo **ambulatorio** con **hasta 12 horas** para bajar la presión (típico: hipertenso conocido que **dejó la medicación** o hizo una transgresión); **emergencia**, con daño de órgano blanco (**cerebro, corazón, riñón y retina**), **de 30 minutos a 2 horas** según el órgano dañado. Merlín también avisa que el consenso más reciente deja de usar «crisis hipertensiva» y «daño de órgano blanco»: si te lo preguntan, explicá la división clásica urgencia/emergencia, que es la que usa la cátedra.' },

        { t: 'ojo', text: 'Otros puntos de la clase grabada de HTA de Merlín que hay que corregir con Argente y Ortega: el **nivel 3** (≥ 180/110) es una **categoría de la HTA crónica** y no es lo mismo que la **crisis**, que es una elevación **aguda** con o sin daño de órgano. El **feocromocitoma** es un tumor de la **médula suprarrenal** que segrega **catecolaminas**, no aldosterona; el **Cushing** es exceso de **cortisol** y el exceso de aldosterona es el **hiperaldosteronismo primario** (Conn). En el SRAA primero se libera **renina** → angiotensina I → **angiotensina II** (por la ECA, sobre todo en el pulmón) → **aldosterona**, y no al revés. En la HVI el **choque de punta** está en el **5.º espacio** y es **sostenido y ampliado** (no «disminuido»); el **R4** es de la HVI (ventrículo **rígido**) y el **R3**, del ventrículo **dilatado**. La cintura se mide al **final de una espiración normal**; los cortes habituales son **≥ 88 cm** en la mujer y **≥ 102 cm** en el hombre (Argente; Merlín dice 80 y 100). Y el edema de papila indica **HTA maligna o encefalopatía hipertensiva**, no un ACV.' },
        { t: 'sec', n: 7 },
        {
          t: 'valores',
          titulo: 'Cómo se confirma',
          filas: [
            ['**Consultorio**', '≥ 140/90 en **2–3 consultas** (Ortega: 3 determinaciones en 2–3 semanas; OMS: 2 tomas en cada brazo en días distintos en ≤ 15 días).'],
            ['**MAPA** (24 h, cada 15–30 min)', 'HTA si **24 h ≥ 130/80**, **día ≥ 135/85**, **noche ≥ 120/70**. ≥ 70 % de lecturas válidas. **Mejor predictor de daño orgánico**; detecta bata blanca y enmascarada.'],
            ['**AMPA** (domiciliaria; «MDPA» en Merlín)', '≥ 3–4 días (ideal 7), **2 tomas a la mañana y 2 a la noche**, antes del desayuno y la cena, **antes de la medicación** y con la vejiga vacía; **se descarta el primer día**; HTA si el promedio es **≥ 135/85**. Simple y barato; no lo afecta la bata blanca.'],
          ],
        },
        { t: 'paso', titulo: 'Estudios iniciales (daño de órgano y causa)', items: ['**Laboratorio**: hemograma, glucemia, perfil lipídico, **creatinina** y filtrado, **ionograma** (K), ácido úrico, **orina completa** y **microalbuminuria**.', '**ECG** (hipertrofia del VI) y **ecocardiograma**; **fondo de ojo**.', 'Si se sospecha secundaria: eco-Doppler renal, aldosterona/renina, catecolaminas, cortisol, polisomnografía.'] },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento (Merlín PDF 5)', items: ['**Cambios de estilo de vida** (siempre): actividad física **150 min/semana**, dieta **DASH baja en sal**, **IMC < 25**, **no fumar**, alcohol ≤ 2 tragos/día (hombres) y ≤ 1 (mujeres).', '**Fármacos**, según el perfil: **IECA / ARA II**, **calcioantagonistas**, **diuréticos** (tiazidas) y **betabloqueantes**; a menudo combinados.', '**Meta**: **< 130/80** individualizada según edad y comorbilidades; controles periódicos y adherencia.', 'Tratar la **causa** en la secundaria.'] },
      ],
      oral: '«La hipertensión arterial es el aumento crónico o sostenido de la presión arterial, sistólica igual o mayor a 140 y/o diastólica igual o mayor a 90 milímetros de mercurio, confirmado en mediciones repetidas. Es primaria o esencial en el 95 % de los casos, multifactorial, con factores como la sal, la obesidad, el sedentarismo y el alcohol, y secundaria en el 5 %, por causas renales, endocrinas como el hiperaldosteronismo o el feocromocitoma, coartación de aorta o fármacos como los anticonceptivos. La presión depende del gasto cardíaco y la resistencia periférica, regulados por el sistema renina-angiotensina-aldosterona, el simpático y el endotelio. Suele ser asintomática —la asesina silenciosa—, con cefalea occipital como síntoma más frecuente, y se manifiesta por el daño de los órganos blancos: corazón, cerebro, riñón, retina y arterias…»',
      practica: {
        choice: [
          { q: 'HTA de bata blanca:', opciones: ['Normal en consultorio, alta en casa', 'Alta en consultorio, normal fuera (MAPA)', 'Alta con 3 fármacos', 'Con daño agudo de órgano'], ok: 1, por: 'La enmascarada es la inversa.' },
          { q: 'Emergencia hipertensiva:', opciones: ['TA 190/115 sin síntomas', 'TA elevada con daño agudo de órgano blanco', 'TA 145/92 en dos tomas', 'Cefalea leve con TA 160/100'], ok: 1, por: 'Descenso inmediato (< 1 h), IV, sin bajar más del 20–25 % la primera hora.' },
          { q: 'La PA sistólica corresponde a:', opciones: ['Fase V de Korotkoff', 'Fase I de Korotkoff', 'Fase IV', 'Desaparición del pulso radial al desinflar'], ok: 1, por: 'Fase I: primer ruido nítido. Fase V (desaparición): diastólica.' },
          { q: 'Causa más frecuente de HTA secundaria:', opciones: ['Feocromocitoma', 'Enfermedad renal parenquimatosa', 'Coartación', 'Cushing'], ok: 1, por: 'En mujeres en edad fértil, Ortega destaca los ACO.' },
          { q: 'Umbral de HTA en el MAPA de 24 h:', opciones: ['≥ 140/90', '≥ 130/80', '≥ 120/70', '≥ 160/100'], ok: 1, por: 'Día ≥ 135/85, noche ≥ 120/70.' },
          { q: 'Con la AHA/ACC 2017, 134/86 es:', opciones: ['Normal', 'Elevada', 'HTA estadio 1', 'HTA estadio 2'], ok: 2, por: 'AHA/ACC: estadio 1 = 130–139 / 80–89. Con JNC 7 sería prehipertensión.' },
        ],
        desarrollo: [
          { q: 'Explicá la técnica de toma de la presión arterial.', a: 'Reposo 5 min, sentado, brazo a la altura del corazón, manguito adecuado 2–4 cm sobre el pliegue, método palpatorio, insuflar 20–30 mmHg sobre la desaparición del radial, desinflar 2–3 mmHg/s, Korotkoff I = PAS, V = PAD, 2 tomas, ambos brazos.' },
          { q: 'Nombrá las tres clasificaciones de HTA y sus cortes.', a: 'JNC 7, AHA/ACC 2017 y SAC/ESC (ver cuadro).' },
          { q: 'Órganos blancos y cómo se evalúa cada uno.', a: 'Corazón (ECG, eco), cerebro (neurológico), riñón (creatinina, microalbuminuria), retina (fondo de ojo), arterias (pulsos).' },
          { q: 'Urgencia vs emergencia hipertensiva.', a: 'Sin o con daño agudo de órgano blanco; descenso en 24–48 h oral vs inmediato IV.' },
          { q: '¿Cuándo sospechar HTA secundaria?', a: 'Jóvenes o > 55–60, brusca, resistente; hipopotasemia, soplo abdominal, crisis adrenérgicas, pulsos femorales débiles.' },
        ],
      },
      fuentes: 'Apunte de Ortega pp. 169–170 (técnica) y 176–181 · Instituto Merlín PDF 5 «HTA» y clase grabada «Hipertensión arterial» · Diapositivas de Marcelo «HTA» · Argente-Álvarez cap. 29-3 (Korotkoff). Cortes AHA/ACC 2017 y Consenso Argentino SAC 2018: tomados de esas guías (no figuran en las fuentes de la cátedra).',
    },

    {
      tema: 'ic',
      grupo: 'Insuficiencia cardíaca',
      titulo: 'Insuficiencia cardíaca',
      porque: [
        'Si el corazón no bombea lo suficiente, el organismo **compensa**: **más precarga** (Frank-Starling), **simpático** (taquicardia, vasoconstricción) y **SRAA** (retiene sodio y agua). Sostiene la presión al principio pero **sobrecarga** al corazón y lo empeora.',
        'Lo que el ventrículo no expulsa **se acumula atrás** (falla **retrógrada**): si falla el izquierdo, en el **pulmón** (disnea, crepitantes); si falla el derecho, en las **venas sistémicas** (yugulares, hígado, edemas). **Adelante** llega poco (falla **anterógrada**): fatiga, frialdad, oliguria.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Síndrome clínico caracterizado por **síntomas típicos** (disnea, fatiga) que pueden acompañarse de **signos** (edema de miembros inferiores, estertores crepitantes), causado por una **anomalía cardíaca estructural o funcional** que produce una **reducción del gasto cardíaco** o una **elevación de las presiones intracardíacas** en reposo o en esfuerzo (Ortega, Merlín). Marcelo: el corazón no puede bombear la sangre que necesitan los tejidos, o solo lo logra con **presiones de llenado altas**.' },

        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Etiología (Ortega, Merlín)',
          head: ['Mecanismo', 'Causas'],
          filas: [
            ['**Daño del miocardio** (↓ contractilidad)', '**Cardiopatía isquémica** (la más frecuente, ~75 % de las de FE reducida), **miocardiopatía dilatada**, **Chagas**, miocarditis, tóxicos (alcohol, quimioterapia)'],
            ['**Sobrecarga de presión**', '**HTA**, **estenosis aórtica**'],
            ['**Sobrecarga de volumen**', '**Insuficiencias valvulares** (mitral, aórtica), cortocircuitos, fístulas AV'],
            ['**Llenado alterado** (diastólica)', 'Hipertrofia (HTA, miocardiopatía hipertrófica), miocardiopatía restrictiva, **pericarditis constrictiva**, **taponamiento**, estenosis mitral'],
            ['**Alto gasto**', '**Anemia**, **tirotoxicosis**, beriberi, fístulas'],
            ['**Arritmias**', 'Taquiarritmias y bradiarritmias crónicas'],
          ],
        },
        { t: 'clave', titulo: 'Desencadenantes de la descompensación (Merlín, Argente)', items: ['**Transgresión alimentaria** (sal) y **abandono de la medicación**: las causas más comunes (Argente).', '**Infecciones**, **arritmias** (FA), **síndrome coronario agudo**, **crisis hipertensiva**, **TEP**, anemia, fiebre, embarazo, tirotoxicosis, AINE.'] },
        { t: 'paso', titulo: 'Factores de riesgo (Marcelo)', text: 'Edad, **HTA**, **diabetes**, síndrome metabólico, aterosclerosis, tabaco, alcohol, fiebre reumática, arritmias, no cumplir el tratamiento, sal.' },
        { t: 'paso', titulo: 'Factores de riesgo según la clase de Merlín', items: ['**No modificables**: genética, **edad** (> 50 años), **sexo**, raza; Merlín remarca al **hombre > 65 años**.', '**Modificables**: estilo de vida — **alcohol**, **obesidad**, **sedentarismo**, **diabetes** y **HTA mal controladas**.', 'Causas que nombra: **HTA** (la principal), diabetes, tiroides (hipo e hiper), Cushing, feocromocitoma, hiperaldosteronismo, embarazo, herencia y abuso de sustancias.'] },

        { t: 'sec', n: 3 },
        {
          t: 'procedimiento',
          titulo: 'Fisiopatología: de la caída del gasto a los síntomas (Ortega pp. 191–192, Merlín)',
          pasos: [
            '**Evento inicial**: cae el **gasto cardíaco** (o hacen falta **presiones de llenado** más altas para mantenerlo).',
            '**Frank-Starling**: más volumen de fin de diástole estira el sarcómero y aumenta la contracción… a costa de **congestión retrógrada**.',
            '**Simpático** (barorreceptores): ↑ FC y contractilidad, **vasoconstricción** arterial (↑ poscarga) y venosa (↑ precarga), activa el SRAA.',
            '**SRAA**: angiotensina II (vasoconstricción, ↑ simpático, ADH, **remodelado**) y **aldosterona** (retiene **Na y agua**, pierde K y Mg) → **hipervolemia** → edemas.',
            '**Péptidos natriuréticos** (ANP auricular, **BNP** ventricular): vasodilatan y eliminan sodio, pero no alcanzan.',
            '**Con el tiempo**: la compensación se vuelve **perjudicial** — ↑ poscarga baja más la fracción de eyección, ↑ precarga eleva las presiones de llenado; **hipertrofia y dilatación** (remodelado) → círculo vicioso.',
          ],
          interpreta: ['**Retrógrada** (congestión): izquierda → ↑ presión de AI y capilar pulmonar → **edema pulmonar**; derecha → ↑ presión venosa sistémica → yugulares, hígado, edemas.', '**Anterógrada** (bajo gasto): **hipoperfusión** — fatiga, frialdad, cianosis periférica, **oliguria**, confusión.'],
        },

        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'Izquierda vs derecha (Ortega, Merlín)',
          head: ['', 'IC izquierda', 'IC derecha'],
          filas: [
            ['Dónde se acumula', '**Pulmón**', '**Circulación sistémica** y porta'],
            ['Síntomas', '**Disnea de esfuerzo** (el más **sensible**) → **ortopnea** → **disnea paroxística nocturna** (el más **específico**) → **edema agudo de pulmón**; tos nocturna; **asma cardíaca** (sibilancias); Cheyne-Stokes', '**Edemas** de declive, **nicturia**, **dolor en hipocondrio derecho** (hígado congestivo), plenitud gástrica, anorexia, distensión abdominal'],
            ['Signos', '**Crepitantes** bibasales, **R3** (galope), **pulso alternante**, **choque de punta desplazado**, derrame pleural', '**Ingurgitación yugular**, **reflujo hepatoyugular**, **hepatomegalia** (pulso hepático), **ascitis**, **edemas con fóvea**, esplenomegalia'],
            ['Causa más frecuente', 'Cardiopatía isquémica, HTA, valvulopatías', '**La IC izquierda**. Pura: **cor pulmonale** (agudo: TEP masivo; crónico: **EPOC**, fibrosis, TBC extensa)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'IC aguda vs crónica (Merlín PDF 4 + Ortega) — pregunta del Dr. De la Vega',
          head: ['', 'IC aguda', 'IC crónica'],
          filas: [
            ['Definición', '**Rápida instauración** (horas/días) de síntomas y signos, **de novo** o **descompensación** de una crónica', 'Situación **prolongada** (meses/años), persistente'],
            ['Disnea', 'Intensa y brusca; **edema agudo de pulmón**: disnea grave, **expectoración espumosa asalmonada**, cianosis, crepitantes hasta los vértices — **urgencia**', 'Al principio **de esfuerzo** (clase funcional), progresiva'],
            ['Congestión / hipoperfusión', 'Pueden coexistir: perfiles de **Forrester**', 'Congestión recurrente; edema crónico de pulmón'],
            ['Remodelado', 'No necesariamente establecido', 'Frecuente (hipertrofia, dilatación)'],
            ['Tratamiento', '**Estabilización inmediata**', 'Crónico y **prevención de descompensaciones**'],
          ],
        },
        { t: 'ojo', text: 'En la clase de Merlín el corte es por tiempo: **aguda < 30 días**, con síntomas de **congestión pulmonar** (ortopnea, DPN, tos, fatiga); **crónica > 3 meses**, con signos de corazón remodelado: **ingurgitación yugular**, **reflujo hepatoyugular**, **R3** y **choque de punta desplazado**. Merlín también dice que hoy se habla de IC **izquierda o global** más que de derecha aislada.' },
        { t: 'final', docente: VEGA, q: 'Insuficiencia cardíaca: criterios de Framingham y clínica crónica y aguda.', a: 'Definición → mecanismos (caída del gasto, compensación por Frank-Starling, simpático y SRAA, que luego empeora). **Crónica**: disnea de esfuerzo progresiva → ortopnea → DPN; signos izquierdos (crepitantes, R3, choque desplazado) y derechos (ingurgitación yugular, reflujo hepatoyugular, hepatomegalia, edemas). **Aguda**: instalación en horas o días, de novo o descompensada (sal, abandono del tratamiento, infección, arritmia, isquemia); su forma típica es el **edema agudo de pulmón** (disnea intensa, esputo espumoso asalmonado, crepitantes difusos, cianosis) y se clasifica con **Forrester** (caliente/frío, seco/húmedo). Diagnóstico **clínico** con **Framingham** (cuadro siguiente).' },

        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen físico (Ortega p. 194, Merlín)',
          head: ['Paso', 'Hallazgos'],
          filas: [
            ['Signos vitales', 'TA **sentado, acostado y de pie**, FC, ritmo (FA), características del pulso (**alternante**), FR y patrón (**Cheyne-Stokes**)'],
            ['Inspección', 'Taquipnea, **ortopnea**, cianosis, diaforesis, **ictericia** (hígado congestivo), signos de hipoperfusión (**frialdad**, cianosis acral), **ingurgitación yugular**, edemas, **caquexia cardíaca**'],
            ['Inspección venosa (Merlín)', '**Ingurgitación yugular**, **signo de Kussmaul** (la yugular no colapsa —o se llena— en la inspiración), reflujo hepatoyugular, hepatomegalia por congestión'],
            ['Palpación', 'Taquicardia, **pulso alternante**, **choque de punta desplazado** hacia abajo y afuera (el signo más **sensible y específico** según Argente), **hepatomegalia** dolorosa, **reflujo hepatoyugular**, ascitis, **edemas con fóvea** (Godet); **R2 pulmonar palpable** si hay hipertensión pulmonar (Merlín); pulsos carotídeos y periféricos disminuidos (bajo gasto)'],
            ['Auscultación', '**R3** (llenado rápido de un ventrículo dilatado), **R4** (aurícula contra ventrículo rígido): **galope**; soplos de **insuficiencia mitral o tricuspídea** (dilatación del anillo); **crepitantes** inspiratorios bibasales, sibilancias (asma cardíaca), MV abolido si hay derrame'],
          ],
        },
        { t: 'maniobras', ids: ['pulso-venoso-yugular', 'presion-venosa-lewis', 'choque-de-punta', 'auscultacion-r3-r4'] },

        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Criterios de Framingham COMPLETOS — pregunta de la Dra. Rocha y del Dr. De la Vega',
          head: ['Mayores', 'Menores'],
          filas: [
            ['**Disnea paroxística nocturna** (u ortopnea)', '**Edemas de miembros inferiores** (maleolares bilaterales)'],
            ['**Ingurgitación yugular** (PVC > 16 cm H2O)', '**Tos nocturna**'],
            ['**Estertores pulmonares** (crepitantes)', '**Disnea de esfuerzo**'],
            ['**Cardiomegalia** (clínica o Rx)', '**Hepatomegalia**'],
            ['**Edema agudo de pulmón**', '**Taquicardia > 120 lpm**'],
            ['**Tercer ruido** (galope)', '**Derrame pleural**'],
            ['**Reflujo hepatoyugular**', '*Capacidad vital ↓ a 1/3 de la máxima* (Merlín, Marcelo)'],
            ['*Pérdida de peso > 4,5 kg en 5 días de tratamiento* (mayor o menor; Merlín, Marcelo)', ''],
          ],
        },
        { t: 'clave', titulo: 'Cómo se usan', items: ['**IC = 2 mayores**, o **1 mayor + 2 menores** (Argente agrega: **o 3 menores**).', 'Los menores valen solo si no tienen **otra causa** que los explique (HTP, cirrosis, ascitis, nefrótico).', 'Regla de los mayores: **DECIRTE** — **D**PN, **E**stertores, **C**ardiomegalia, **I**ngurgitación yugular, **R**eflujo hepatoyugular, **T**ercer ruido, **E**dema agudo de pulmón.', 'Los 7 mayores y 6 menores en negrita son los del cuadro 30-2-7 de **Argente**; lo que está en cursiva lo agregan Merlín y Marcelo (versión original de McKee).'] },
        {
          t: 'cuadro',
          titulo: 'Clase funcional NYHA y estadios ACC/AHA',
          head: ['NYHA (síntomas)', 'Estadios ACC/AHA (evolución)'],
          filas: [
            ['**I**: sin limitación; la actividad ordinaria no da síntomas', '**A**: alto riesgo (HTA, DBT, dislipidemia, cardiotóxicos), **sin** cardiopatía estructural'],
            ['**II**: leve limitación; la actividad **ordinaria** da disnea, fatiga o palpitaciones', '**B**: cardiopatía **estructural sin síntomas** (HVI, IAM previo, valvulopatía asintomática)'],
            ['**III**: marcada limitación; actividad **menor que la habitual** da síntomas; cómodo en reposo', '**C**: cardiopatía estructural **con síntomas** actuales o previos'],
            ['**IV**: síntomas **en reposo**; cualquier actividad los empeora', '**D**: IC **refractaria** pese al tratamiento máximo (trasplante, soporte)'],
          ],
        },
        { t: 'paso', titulo: 'Otras clasificaciones', items: ['Por **fracción de eyección** (Merlín): **reducida < 40 %** (sistólica: isquémica, dilatada), **rango medio 41–49 %**, **preservada ≥ 50 %** (diastólica: HTA, hipertrófica, restrictiva; ancianos, obesos, mujeres).', 'Merlín agrega la **FE mejorada**: una FE **reducida** que con el tratamiento **sube ≥ 10 puntos y supera el 40 %**. La clasificación por FE es la **más usada** porque **define el tratamiento**; se mide con **ecocardiograma Doppler**.', 'En la clase de Merlín, los estadios ACC/AHA con sus **nombres nuevos**: A = **riesgo de IC**, B = **pre-IC** (alteración estructural sin síntomas), C = **IC sintomática**, D = **IC avanzada** (internaciones frecuentes, candidato a trasplante).', 'Por **lado** (izquierda, derecha, global), **tiempo** (aguda, crónica), **gasto** (bajo: frío, pálido, pulso pequeño; alto: caliente, pulso amplio).', '**Forrester** (IC aguda): **perfusión** (caliente/frío) × **congestión** (seco/húmedo) → I caliente-seco · **II caliente-húmedo (el más frecuente)** · III frío-seco · **IV frío-húmedo (el más grave)**.'] },

        { t: 'sec', n: 7 },
        { t: 'ojo', text: 'Corregí con Argente estas afirmaciones de las clases grabadas de IC de Merlín (partes 1 y 2): en la IC el corazón **no** se vuelve «cronotrópico negativo»: la compensación simpática da **taquicardia**. La poscarga del VD es la **resistencia vascular pulmonar** (la del VI, la sistémica). El primer síntoma suele ser la **disnea de esfuerzo**, no el edema. En el perfil de Forrester **frío y húmedo** (shock cardiogénico) **no se transfunde**: se dan inotrópicos, vasodilatadores y diuréticos según la presión; los **fluidos** son para el **frío y seco**. El **R4** se debe a la **contracción auricular** contra un ventrículo **rígido** (HVI), no a sangre residual ni a insuficiencia aórtica, y no toda taquicardia tiene galope. El **BNP** y el **NT-proBNP** son **péptidos natriuréticos** que libera el **ventrículo** distendido, no troponinas (la troponina es un marcador de **necrosis**). Y un FEVI normal es **≥ 50–55 %**, no «más del 70 %».' },
        { t: 'paso', titulo: 'Diagnóstico', items: ['Es **eminentemente clínico** (Framingham); los estudios buscan la **causa** y la **gravedad**.', '**ECG** a todos (hipertrofia, isquemia, FA, bloqueos).', '**Rx de tórax**: **cardiomegalia** (índice cardiotorácico > 0,5), redistribución de flujo, líneas B de Kerley, edema alveolar «en alas de mariposa», derrame pleural.', '**Ecocardiograma Doppler**: **fracción de eyección**, dimensiones, válvulas, función diastólica.', '**BNP > 35 pg/mL** o **NT-proBNP > 125 pg/mL** (Ortega): suben con la presión de fin de diástole; útiles para diagnóstico y descompensación.', 'Laboratorio: hemograma (anemia), función renal, ionograma (hiponatremia dilucional), hepatograma, glucemia, perfil lipídico, TSH.'] },
        { t: 'paso', titulo: 'Interrogatorio rápido (Marcelo: FACES)', text: '**F**atigabilidad · **A**ctividad (¿la redujo?) · **C**onfort al subir un piso · **E**demas · **S**ofocación (falta de aire).' },

        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Tratamiento', items: ['**Desencadenante y causa**: tratar isquemia, HTA, valvulopatía, arritmia, infección; **adherencia**.', '**Medidas generales**: restricción de **sal**, control del **peso diario**, actividad física adaptada, vacunas, evitar AINE.', '**IC crónica con FE reducida** (guías actuales; los fármacos no figuran en las fuentes de la cátedra): **IECA / ARA II / sacubitrilo-valsartán**, **betabloqueantes**, **antagonistas de la aldosterona** (espironolactona) e **iSGLT2**; **diuréticos de asa** (furosemida) para la congestión.', '**IC aguda / edema agudo de pulmón**: sentado, **O2**, **furosemida IV**, **nitratos** si la TA lo permite, VNI; tratar el desencadenante.'] },
      ],
      oral: '«La insuficiencia cardíaca es un síndrome clínico caracterizado por síntomas típicos, como disnea y fatiga, que pueden acompañarse de signos como edemas y crepitantes, causado por una anomalía estructural o funcional del corazón que reduce el gasto cardíaco o eleva las presiones intracardíacas en reposo o en esfuerzo. Su causa más frecuente es la cardiopatía isquémica, seguida de la hipertensión, las valvulopatías y las miocardiopatías, y se descompensa sobre todo por transgresión de la dieta, abandono del tratamiento, infecciones o arritmias. Al caer el gasto se activan el mecanismo de Frank-Starling, el simpático y el sistema renina-angiotensina-aldosterona, que compensan al principio pero con el tiempo empeoran la función. Lo que el ventrículo no expulsa se acumula atrás: si falla el izquierdo, en el pulmón, con disnea de esfuerzo, ortopnea, disnea paroxística nocturna y edema agudo de pulmón; si falla el derecho, en la circulación sistémica, con ingurgitación yugular, hepatomegalia y edemas…»',
      practica: {
        choice: [
          { q: 'Criterio MAYOR de Framingham:', opciones: ['Edema de miembros inferiores', 'Reflujo hepatoyugular', 'Hepatomegalia', 'Taquicardia > 120'], ok: 1, por: 'Mayores: DECIRTE. Edemas, hepatomegalia y taquicardia son menores.' },
          { q: 'Diagnóstico de IC por Framingham:', opciones: ['1 mayor', '2 mayores o 1 mayor + 2 menores', '4 menores obligatorios', 'Solo con ecocardiograma'], ok: 1, por: 'Argente agrega «o 3 menores».' },
          { q: 'Síntoma más específico de IC:', opciones: ['Disnea de esfuerzo', 'Disnea paroxística nocturna', 'Fatiga', 'Tos'], ok: 1, por: 'La disnea de esfuerzo es la más sensible (Argente cuadro 30-2-8).' },
          { q: 'Causa más frecuente de IC derecha:', opciones: ['EPOC', 'IC izquierda', 'TEP', 'Estenosis pulmonar'], ok: 1, por: 'El cor pulmonale es la IC derecha pura por enfermedad pulmonar.' },
          { q: 'NYHA clase III:', opciones: ['Síntomas en reposo', 'Síntomas con actividad menor que la habitual', 'Sin limitación', 'Síntomas con actividad ordinaria'], ok: 1, por: 'IV: en reposo; II: actividad ordinaria.' },
          { q: 'Perfil de Forrester más frecuente en la IC aguda:', opciones: ['Caliente y seco', 'Caliente y húmedo', 'Frío y seco', 'Frío y húmedo'], ok: 1, por: 'El frío y húmedo es el más grave.' },
        ],
        desarrollo: [
          { q: 'Explicá la fisiopatología de la IC y por qué la compensación la empeora.', a: 'Frank-Starling, simpático y SRAA: sostienen la presión pero aumentan pre- y poscarga, retienen sodio y remodelan el corazón.' },
          { q: 'Enumerá todos los criterios de Framingham y cómo se usan.', a: 'Ver cuadro: 7 mayores, 6 menores (+ peso y capacidad vital); 2 mayores o 1 + 2 menores (o 3 menores).' },
          { q: 'Compará IC izquierda y derecha.', a: 'Pulmón vs sistémica; síntomas y signos de cada una; causa de la derecha.' },
          { q: 'Diferenciá IC aguda y crónica.', a: 'Instauración, disnea, EAP, Forrester, remodelado, objetivo del tratamiento.' },
          { q: 'Clasificaciones de la IC.', a: 'NYHA, estadios A–D, FE (reducida, rango medio, preservada), lado, tiempo, gasto, Forrester.' },
        ],
      },
      fuentes: 'Apunte de Ortega pp. 188–195 · Argente-Álvarez cap. 30-2 (cuadro 30-2-7, p. 388; cuadro 30-2-8) · Instituto Merlín PDF 4 «Insuficiencia cardíaca» (Forrester, aguda vs crónica, Framingham) y clases grabadas «Insuficiencia cardíaca» 1 y 2 · Apunte de Marcelo (fotos IC pp. 31–36: definición, NYHA, Framingham, FACES). Fármacos de la IC crónica: guías actuales (no figuran en las fuentes de la cátedra).',
    },
  ],
  noOlvidar: [
    { q: 'HTA', a: '≥ 140/90 sostenida, confirmada en tomas repetidas (o MAPA ≥ 130/80 en 24 h; AMPA ≥ 135/85).' },
    { q: 'Primaria vs secundaria', a: '95 % esencial · 5 % secundaria (renal parenquimatosa la más frecuente; ACO en mujeres jóvenes).' },
    { q: 'Toma de la TA', a: 'Reposo 5 min, sentado, brazo a la altura del corazón, palpatorio primero, +20–30 mmHg, desinflar 2–3 mmHg/s, Korotkoff I = PAS, V = PAD.' },
    { q: 'Tres clasificaciones', a: 'JNC 7 (Ortega) · AHA/ACC 2017 (estadio 1 = 130–139/80–89) · SAC/ESC (niveles 1–3: 140, 160, 180).' },
    { q: 'Bata blanca / enmascarada', a: 'Alta en consultorio y normal fuera / normal en consultorio y alta fuera. MAPA.' },
    { q: 'Urgencia vs emergencia', a: 'Emergencia = daño agudo de órgano blanco → descenso < 1 h IV (≤ 25 %).' },
    { q: 'Órganos blancos', a: 'Corazón, cerebro, riñón, retina, arterias.' },
    { q: 'IC: compensación', a: 'Frank-Starling, simpático, SRAA (+ péptidos natriuréticos): compensan y después empeoran.' },
    { q: 'IC izquierda / derecha', a: 'Pulmón (disnea, ortopnea, DPN, EAP, crepitantes, R3) / sistémica (yugulares, RHY, hepatomegalia, edemas). Causa de la derecha: la izquierda.' },
    { q: 'Framingham', a: 'DECIRTE mayores · menores: edemas, tos nocturna, disnea de esfuerzo, hepatomegalia, FC > 120, derrame. 2 M o 1 M + 2 m (o 3 m).' },
    { q: 'NYHA', a: 'I sin límite · II actividad ordinaria · III menor que la habitual · IV reposo.' },
    { q: 'Forrester', a: 'Caliente/frío × seco/húmedo; II caliente-húmedo el más frecuente; IV frío-húmedo el más grave.' },
    { q: 'BNP', a: 'BNP > 35 pg/mL · NT-proBNP > 125 pg/mL.' },
  ],
};
